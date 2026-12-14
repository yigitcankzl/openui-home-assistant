"""Tests for the model plumbing and the openui/generate websocket command."""

from __future__ import annotations

import asyncio
from types import SimpleNamespace

import aiohttp
import pytest

from custom_components.openui import limits, websocket
from custom_components.openui.websocket import (
    BUSY_MESSAGE,
    NO_MODEL_MESSAGE,
    UpstreamError,
    build_user_message,
    model_settings,
    stream_chat,
    ws_generate,
)

from .conftest import API_KEY, CONTENT, FakeConnection, FakeHass

FRESH_PROMPT = (websocket.PROMPT_DIR / "system_prompt.txt").read_text("utf-8")
MESSAGES = [{"role": "user", "content": "hi"}]
ENV_VARS = (
    "OPENUI_LLM_API_BASE", "OPENUI_LLM_API_KEY", "OPENUI_LLM_MODEL", "OPENUI_RATE_LIMIT_PER_HOUR",
    "OPENUI_DEMO_PUBLIC", "OPENUI_PUBLIC_LIVE", "OPENUI_LIMIT_PER_IP_HOUR", "OPENUI_LIMIT_PER_DAY",
    "OPENUI_MAX_PROMPT_CHARS", "OPENUI_MAX_REQUEST_CHARS",
)


@pytest.fixture(autouse=True)
def clean_env(monkeypatch):
    for name in ENV_VARS:
        monkeypatch.delenv(name, raising=False)


@pytest.fixture
async def session():
    async with aiohttp.ClientSession() as session:
        yield session


# --- stream_chat -----------------------------------------------------------


async def test_stream_chat_yields_only_content_deltas(upstream, session):
    texts = [
        text
        async for text in stream_chat(
            session, upstream.url("/v1/"), API_KEY, "test-model", MESSAGES
        )
    ]
    assert texts == CONTENT
    (request,) = upstream.requests
    assert request["auth"] == f"Bearer {API_KEY}"
    assert request["body"] == {
        "model": "test-model",
        "messages": MESSAGES,
        "stream": True,
        "temperature": 0.2,
    }


async def test_stream_chat_http_error_has_status(upstream, session):
    with pytest.raises(UpstreamError, match="HTTP 401") as err:
        async for _ in stream_chat(
            session, upstream.url("/bad/v1"), API_KEY, "test-model", MESSAGES
        ):
            pass
    assert "Incorrect API key" in str(err.value)


# --- build_user_message ----------------------------------------------------


def test_build_user_message_fresh():
    assert build_user_message("show lights", "area kitchen") == (
        "Home context:\narea kitchen\n\nRequest: show lights"
    )


def test_build_user_message_edit():
    assert build_user_message("add a fan", "ctx", program="root = Stack([])") == (
        "Home context:\nctx\n\n"
        "Current program:\n```openui\nroot = Stack([])\n```\n\n"
        "Edit request: add a fan\n"
        "Answer with only the statements that change."
    )


def test_build_user_message_repair():
    errors = [
        {
            "code": "unknown-entity",
            "statementId": "fan",
            "message": "fan.attic does not exist",
            "hint": "use fan.bedroom",
        },
        {"code": "parse", "statementId": None, "message": "unexpected token"},
    ]
    assert build_user_message("add a fan", "ctx", "root = Stack([fan])", errors) == (
        "Home context:\nctx\n\n"
        "Current program:\n```openui\nroot = Stack([fan])\n```\n\n"
        "Request: add a fan\n\n"
        "Errors:\n"
        "- unknown-entity at fan: fan.attic does not exist (hint: use fan.bedroom)\n"
        "- parse: unexpected token\n\n"
        "Fix these errors. Answer with only the statements that change."
    )


# --- model_settings --------------------------------------------------------


def test_model_settings_env_fallback(monkeypatch):
    hass = FakeHass()
    assert model_settings(hass) is None

    monkeypatch.setenv("OPENUI_LLM_API_BASE", "http://llm.local/v1")
    monkeypatch.setenv("OPENUI_LLM_MODEL", "m")
    assert model_settings(hass) is None  # all three are needed

    monkeypatch.setenv("OPENUI_LLM_API_KEY", "k")
    assert model_settings(hass) == {
        "base_url": "http://llm.local/v1",
        "model": "m",
        "api_key": "k",
    }


def test_model_settings_prefers_config_entry(monkeypatch):
    for name in ENV_VARS:
        monkeypatch.setenv(name, "env")
    data = {"base_url": "https://api.openai.com/v1", "model": "gpt", "api_key": "k"}
    disabled = SimpleNamespace(data={**data, "model": "off"}, disabled_by="user")
    entry = SimpleNamespace(data=data, disabled_by=None)
    assert model_settings(FakeHass([disabled, entry])) == data


# --- openui/generate end to end ----------------------------------------------


async def run_generate(hass, connection, **fields):
    msg = ws_generate._ws_schema({"id": 7, "type": "openui/generate", **fields})
    ws_generate(hass, connection, msg)
    await asyncio.gather(*hass.tasks, return_exceptions=True)


def configure(monkeypatch, upstream, session, path="/v1"):
    monkeypatch.setenv("OPENUI_LLM_API_BASE", upstream.url(path))
    monkeypatch.setenv("OPENUI_LLM_API_KEY", API_KEY)
    monkeypatch.setenv("OPENUI_LLM_MODEL", "test-model")
    monkeypatch.setattr(websocket, "async_get_clientsession", lambda hass: session)


async def test_generate_streams_chunks_then_done(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    hass, conn = FakeHass(), FakeConnection()

    await run_generate(hass, conn, prompt="show lights", context="x" * 20000)

    assert conn.results == [7]
    assert conn.events == [
        {"type": "chunk", "text": CONTENT[0]},
        {"type": "chunk", "text": CONTENT[1]},
        {"type": "done", "model": "test-model", "limits": {"public": False, "live": True, "left": None, "per_ip_hour": None, "per_day": None, "max_prompt": None}},
    ]
    system, user = upstream.requests[0]["body"]["messages"]
    assert system == {"role": "system", "content": FRESH_PROMPT}
    assert "x" * websocket.MAX_CONTEXT_CHARS in user["content"]
    assert "x" * (websocket.MAX_CONTEXT_CHARS + 1) not in user["content"]


async def test_generate_edit_uses_edit_prompt(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    hass, conn = FakeHass(), FakeConnection()
    hass.data["openui"] = {"prompts": {"fresh": "FRESH", "edit": "EDIT"}}

    await run_generate(hass, conn, prompt="add a fan", program="root = Stack([])")

    system, user = upstream.requests[0]["body"]["messages"]
    assert system["content"] == "EDIT"
    assert "Edit request: add a fan" in user["content"]
    assert conn.events[-1]["type"] == "done"


async def test_generate_without_model_sends_one_error():
    hass, conn = FakeHass(), FakeConnection()

    await run_generate(hass, conn, prompt="show lights")

    assert conn.results == [7]
    assert conn.events == [{"type": "error", "message": NO_MODEL_MESSAGE}]


async def test_generate_upstream_error_hides_key(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session, path="/bad/v1")
    hass, conn = FakeHass(), FakeConnection()

    await run_generate(hass, conn, prompt="show lights")

    (event,) = conn.events
    assert event["type"] == "error"
    assert "HTTP 401" in event["message"]
    assert API_KEY not in event["message"]


async def test_generate_unsubscribe_cancels_stream(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session, path="/slow/v1")
    hass, conn = FakeHass(), FakeConnection()
    msg = ws_generate._ws_schema({"id": 7, "type": "openui/generate", "prompt": "p"})
    ws_generate(hass, conn, msg)

    async with asyncio.timeout(5):
        while not conn.events:
            await asyncio.sleep(0.01)
    conn.subscriptions.pop(7)()  # what HA does on unsubscribe_events
    (task,) = hass.tasks
    with pytest.raises(asyncio.CancelledError):
        await task

    assert conn.events == [{"type": "chunk", "text": CONTENT[0]}]


async def test_generate_rate_limit_answers_busy_without_calling_the_model(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    monkeypatch.setenv("OPENUI_RATE_LIMIT_PER_HOUR", "2")
    hass = FakeHass()
    hass.data["openui"] = {"prompts": {"fresh": "FRESH", "edit": "EDIT"}}

    for _ in range(3):
        conn = FakeConnection()
        await run_generate(hass, conn, prompt="show lights")

    assert len(upstream.requests) == 2
    (event,) = conn.events
    assert event["message"] == BUSY_MESSAGE
    assert event["limited"] is True
    assert event["limits"]["left"] == 0


# --- a public instance -------------------------------------------------------


def public(monkeypatch, **env):
    monkeypatch.setenv("OPENUI_DEMO_PUBLIC", "1")
    for name, value in env.items():
        monkeypatch.setenv(name, str(value))


async def ask(hass, ip="203.0.113.7", **fields):
    conn = FakeConnection(remote=ip)
    await run_generate(hass, conn, **{"prompt": "show lights", **fields})
    return conn.events[-1]


async def test_public_live_is_off_by_default(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    public(monkeypatch)
    event = await ask(FakeHass())
    assert event["message"] == limits.OFF_MESSAGE
    assert event["limits"]["live"] is False
    assert upstream.requests == []


async def test_public_live_limits_each_ip_per_hour(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    public(monkeypatch, OPENUI_PUBLIC_LIVE=1, OPENUI_LIMIT_PER_IP_HOUR=2)
    hass = FakeHass()
    hass.data["openui"] = {"prompts": {"fresh": "FRESH", "edit": "EDIT"}}
    first = await ask(hass)
    assert first["type"] == "done"
    assert first["limits"]["left"] == 1
    await ask(hass)
    refused = await ask(hass)
    assert refused["message"] == limits.IP_MESSAGE.format(limit=2)
    # Another visitor still has answers.
    assert (await ask(hass, ip="198.51.100.4"))["type"] == "done"
    assert len(upstream.requests) == 3


async def test_public_live_has_a_daily_cap_for_everyone(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    public(monkeypatch, OPENUI_PUBLIC_LIVE=1, OPENUI_LIMIT_PER_DAY=2)
    hass = FakeHass()
    hass.data["openui"] = {"prompts": {"fresh": "FRESH", "edit": "EDIT"}}
    for ip in ("192.0.2.1", "192.0.2.2"):
        assert (await ask(hass, ip=ip))["type"] == "done"
    assert (await ask(hass, ip="192.0.2.3"))["message"] == limits.DAY_MESSAGE.format(limit=2)


async def test_public_live_caps_request_size(monkeypatch, upstream, session):
    configure(monkeypatch, upstream, session)
    public(monkeypatch, OPENUI_PUBLIC_LIVE=1, OPENUI_MAX_PROMPT_CHARS=10, OPENUI_MAX_REQUEST_CHARS=50)
    hass = FakeHass()
    assert (await ask(hass, prompt="x" * 11))["message"] == limits.PROMPT_MESSAGE.format(limit=10)
    event = await ask(hass, prompt="add a fan", program="y" * 60)
    assert event["message"].startswith("This screen is too large")
    assert upstream.requests == []


def test_limits_window_slides():
    settings = limits.Settings(public=True, live=True, per_ip_hour=1, per_day=0, per_hour=0, max_prompt=0, max_request=0)
    counters = limits.Counters()
    assert limits.check(counters, settings, "a", {"prompt": "p"}, now=0) is None
    assert limits.check(counters, settings, "a", {"prompt": "p"}, now=10) is not None
    assert limits.check(counters, settings, "a", {"prompt": "p"}, now=limits.HOUR + 1) is None


def test_ws_limits_reports_what_is_left(monkeypatch):
    public(monkeypatch, OPENUI_PUBLIC_LIVE=1, OPENUI_LIMIT_PER_IP_HOUR=3)
    hass, conn = FakeHass(), FakeConnection(remote="203.0.113.7")
    websocket.ws_limits(hass, conn, {"id": 3, "type": "openui/limits"})
    assert conn.result_values[3] == {"public": True, "live": True, "left": 3, "per_ip_hour": 3, "per_day": 100, "max_prompt": 400, "model": False}
