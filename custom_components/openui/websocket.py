"""The `openui/generate` websocket command: stream an OpenUI Lang program to the card.

The card subscribes with a prompt (plus the current program and parser errors when
editing or repairing). We answer with a subscription result, then events:

    {"type": "chunk", "text": "..."}     one per model delta
    {"type": "done", "model": "..."}     the stream finished
    {"type": "error", "message": "..."}  something went wrong (stream ends)

Unsubscribing cancels the upstream request.
"""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
import json
import logging
import os
from pathlib import Path
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from . import limits
from .const import CONF_API_KEY, CONF_BASE_URL, CONF_MODEL, DOMAIN

_LOGGER = logging.getLogger(__name__)

PROMPT_DIR = Path(__file__).parent
MAX_CONTEXT_CHARS = 16000
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=120)

NO_MODEL_MESSAGE = (
    "No model configured. Add the OpenUI integration or set OPENUI_LLM_* env vars. "
    "Replay demos work without a model."
)


BUSY_MESSAGE = limits.HOURLY_MESSAGE


def _counters(hass: HomeAssistant) -> limits.Counters:
    return hass.data.setdefault(DOMAIN, {}).setdefault("counters", limits.Counters())


class UpstreamError(Exception):
    """The model endpoint answered with an error."""


def model_settings(hass: HomeAssistant) -> dict[str, str] | None:
    """Return {base_url, model, api_key} from the config entry, else env vars."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if not entry.disabled_by:
            return {
                CONF_BASE_URL: entry.data[CONF_BASE_URL],
                CONF_MODEL: entry.data[CONF_MODEL],
                CONF_API_KEY: entry.data[CONF_API_KEY],
            }
    env = {
        CONF_BASE_URL: os.environ.get("OPENUI_LLM_API_BASE"),
        CONF_MODEL: os.environ.get("OPENUI_LLM_MODEL"),
        CONF_API_KEY: os.environ.get("OPENUI_LLM_API_KEY"),
    }
    return env if all(env.values()) else None


def build_user_message(
    prompt: str,
    context: str,
    program: str | None = None,
    errors: list[dict[str, Any]] | None = None,
) -> str:
    """Build the user turn: a fresh request, an edit, or a repair of parser errors."""
    home = f"Home context:\n{context}\n\n"
    if not program and not errors:
        return f"{home}Request: {prompt}"

    current = f"Current program:\n```openui\n{program or ''}\n```\n\n"
    if not errors:
        return (
            f"{home}{current}Edit request: {prompt}\n"
            "Answer with only the statements that change."
        )

    lines = []
    for err in errors:
        where = f" at {err['statementId']}" if err.get("statementId") else ""
        hint = f" (hint: {err['hint']})" if err.get("hint") else ""
        lines.append(f"- {err.get('code', 'error')}{where}: {err.get('message', '')}{hint}")
    return (
        f"{home}{current}Request: {prompt}\n\n"
        "Errors:\n" + "\n".join(lines) + "\n\n"
        "Fix these errors. Answer with only the statements that change."
    )


async def stream_chat(
    session: aiohttp.ClientSession,
    base_url: str,
    api_key: str,
    model: str,
    messages: list[dict[str, str]],
) -> AsyncIterator[str]:
    """POST an OpenAI-compatible streaming chat completion and yield content deltas."""
    async with session.post(
        f"{base_url.rstrip('/')}/chat/completions",
        json={"model": model, "messages": messages, "stream": True, "temperature": 0.2},
        headers={"Authorization": f"Bearer {api_key}"},
        timeout=REQUEST_TIMEOUT,
    ) as resp:
        if resp.status >= 400:
            body = (await resp.text())[:300]
            raise UpstreamError(f"Model endpoint returned HTTP {resp.status}: {body}")

        async for raw in resp.content:  # one SSE line at a time
            line = raw.decode("utf-8", "replace").strip()
            if not line.startswith("data:"):
                continue
            data = line[len("data:") :].strip()
            if data == "[DONE]":
                return
            chunk = json.loads(data)
            if "error" in chunk:
                raise UpstreamError(f"Model endpoint error: {chunk['error']}")
            choices = chunk.get("choices") or [{}]
            # Only `content` is the program; `reasoning_content` and empty deltas are skipped.
            if text := (choices[0].get("delta") or {}).get("content"):
                yield text


async def _system_prompts(hass: HomeAssistant) -> dict[str, str]:
    """Read system_prompt.txt / system_prompt_edit.txt once and cache them."""
    data = hass.data.setdefault(DOMAIN, {})
    if "prompts" not in data:

        def read() -> dict[str, str]:
            return {
                name: (PROMPT_DIR / f"system_prompt{suffix}.txt").read_text("utf-8")
                for name, suffix in (("fresh", ""), ("edit", "_edit"))
            }

        data["prompts"] = await hass.async_add_executor_job(read)
    return data["prompts"]


@websocket_api.websocket_command(
    {
        vol.Required("type"): "openui/generate",
        vol.Required("prompt"): str,
        vol.Optional("context", default=""): str,
        vol.Optional("program"): str,
        vol.Optional("errors"): [dict],
    }
)
@websocket_api.async_response
async def ws_generate(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Stream a model completion to the card as subscription events."""
    msg_id = msg["id"]

    def send(event: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg_id, event))

    # Unsubscribing (or closing the socket) cancels this task and the HTTP request.
    connection.subscriptions[msg_id] = asyncio.current_task().cancel
    connection.send_result(msg_id)

    settings = model_settings(hass)
    if settings is None:
        send({"type": "error", "message": NO_MODEL_MESSAGE})
        return
    settings_limits = limits.Settings.from_env()
    ip = getattr(connection, "remote", None)
    if refused := limits.check(_counters(hass), settings_limits, ip, msg):
        send({"type": "error", "message": refused, "limited": True,
              "limits": limits.status(_counters(hass), settings_limits, ip)})
        return

    api_key = settings[CONF_API_KEY]
    program, errors = msg.get("program"), msg.get("errors")
    try:
        prompts = await _system_prompts(hass)
        system = prompts["edit" if program or errors else "fresh"]
        user = build_user_message(
            msg["prompt"], msg["context"][:MAX_CONTEXT_CHARS], program, errors
        )
        messages = [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ]
        async for text in stream_chat(
            async_get_clientsession(hass),
            settings[CONF_BASE_URL],
            api_key,
            settings[CONF_MODEL],
            messages,
        ):
            send({"type": "chunk", "text": text})
    except TimeoutError:
        send({"type": "error", "message": "The model did not answer within 120 s."})
    except Exception as err:  # noqa: BLE001 - every failure goes back to the card
        message = (str(err) or type(err).__name__).replace(api_key, "***")
        _LOGGER.debug("openui/generate failed: %s", message)
        send({"type": "error", "message": message})
    else:
        send({"type": "done", "model": settings[CONF_MODEL],
              "limits": limits.status(_counters(hass), settings_limits, ip)})


@websocket_api.websocket_command({vol.Required("type"): "openui/limits"})
@callback
def ws_limits(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Whether live answers are on here, and how many this visitor has left."""
    result = limits.status(_counters(hass), limits.Settings.from_env(), getattr(connection, "remote", None))
    result["model"] = model_settings(hass) is not None
    connection.send_result(msg["id"], result)
