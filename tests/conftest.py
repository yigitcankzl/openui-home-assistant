"""Shared fixtures: a fake OpenAI-compatible upstream on localhost and a fake hass.

Run the tests inside the Home Assistant image (it ships homeassistant + aiohttp):

    docker run --rm -e PYTHONDONTWRITEBYTECODE=1 -v "$PWD":/repo -w /repo \
      --entrypoint sh \
      ghcr.io/home-assistant/home-assistant:stable \
      -c "pip install -q pytest pytest-asyncio >/dev/null && python -m pytest tests -q"
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
import sys
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

# Import Home Assistant first: it aliases `voluptuous` to `probatio` on 2026.12+.
import homeassistant  # noqa: E402, F401

from aiohttp import web  # noqa: E402
from aiohttp.test_utils import TestServer  # noqa: E402
import pytest  # noqa: E402

API_KEY = "sk-test-secret"

# A realistic stream: role-only, reasoning, content, null content, usage-only chunks.
SSE_CHUNKS = [
    {"choices": [{"delta": {"role": "assistant"}}]},
    {"choices": [{"delta": {"reasoning_content": "thinking..."}}]},
    {"choices": [{"delta": {"content": "root = Stack("}}]},
    {"choices": [{"delta": {}}]},
    {"choices": [{"delta": {"content": None}}]},
    {"choices": [{"delta": {"content": "[lights])"}}]},
    {"choices": [], "usage": {"total_tokens": 42}},
]
CONTENT = ["root = Stack(", "[lights])"]


async def _sse(request: web.Request, chunks: list[dict], hang: bool = False):
    resp = web.StreamResponse(headers={"Content-Type": "text/event-stream"})
    await resp.prepare(request)
    for chunk in chunks:
        await resp.write(f"data: {json.dumps(chunk)}\n\n".encode())
    if hang:
        await asyncio.sleep(30)
    await resp.write(b"data: [DONE]\n\n")
    return resp


@pytest.fixture
async def upstream():
    """Serve /v1 (canned stream), /bad/v1 (HTTP 401) and /slow/v1 (never finishes)."""
    requests: list[dict] = []

    async def ok(request: web.Request):
        requests.append(
            {"auth": request.headers.get("Authorization"), "body": await request.json()}
        )
        return await _sse(request, SSE_CHUNKS)

    async def unauthorized(request: web.Request):
        return web.json_response(
            {"error": {"message": f"Incorrect API key provided: {API_KEY}"}},
            status=401,
        )

    async def slow(request: web.Request):
        return await _sse(request, SSE_CHUNKS[2:3], hang=True)

    app = web.Application()
    app.router.add_post("/v1/chat/completions", ok)
    app.router.add_post("/bad/v1/chat/completions", unauthorized)
    app.router.add_post("/slow/v1/chat/completions", slow)
    server = TestServer(app)
    await server.start_server()
    yield SimpleNamespace(url=lambda path: str(server.make_url(path)), requests=requests)
    await server.close()


class FakeHass:
    """Just enough of HomeAssistant for the websocket handler."""

    def __init__(self, entries=()):
        self.data: dict = {}
        self.config_entries = SimpleNamespace(async_entries=lambda domain: list(entries))
        self.tasks: list[asyncio.Task] = []

    async def async_add_executor_job(self, func, *args):
        return func(*args)

    def async_create_background_task(self, coro, name, eager_start=False):
        task = asyncio.create_task(coro, name=name)
        self.tasks.append(task)
        return task


class FakeConnection:
    """Records what the handler sends back over the websocket."""

    def __init__(self, remote=None):
        self.remote = remote
        self.subscriptions: dict = {}
        self.results: list[int] = []
        self.result_values: dict = {}
        self.events: list[dict] = []

    def send_result(self, msg_id, result=None):
        self.results.append(msg_id)
        self.result_values[msg_id] = result

    def send_message(self, message):
        self.events.append(message["event"])
