"""OpenUI for Home Assistant: serve the card and stream model output to it.

The integration does three things, once, in ``async_setup``:
  1. serves ``www/openui-card.js`` at ``/openui/openui-card.js``,
  2. adds that URL to every frontend page load (so no Lovelace resource is needed),
  3. registers the ``openui/generate`` and ``openui/limits`` websocket commands.

The model is configured either with a config entry (Settings > Devices & services >
Add integration > OpenUI) or with the ``OPENUI_LLM_API_BASE``, ``OPENUI_LLM_API_KEY``
and ``OPENUI_LLM_MODEL`` environment variables. ``async_setup`` only runs without a
config entry when the domain is listed in configuration.yaml, so for the env var
setup add a bare line::

    openui:
"""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import CARD_URL, DOMAIN
from .websocket import ws_generate, ws_limits

_LOGGER = logging.getLogger(__name__)

CARD_FILE = Path(__file__).parent / "www" / "openui-card.js"

# `openui:` with no options is valid; options are rejected with a log message.
CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the card and register the websocket command (once)."""
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("registered"):
        return True
    data["registered"] = True

    if not await hass.async_add_executor_job(CARD_FILE.is_file):
        _LOGGER.warning(
            "%s is missing; build the card with `npm run build`", CARD_FILE
        )
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(CARD_FILE), cache_headers=False)]
    )
    version = (await async_get_integration(hass, DOMAIN)).version
    frontend.add_extra_js_url(hass, f"{CARD_URL}?v={version}")

    websocket_api.async_register_command(hass, ws_generate)
    websocket_api.async_register_command(hass, ws_limits)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Nothing to start: model settings are read from the entry on each request."""
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    return True
