"""First boot of the demo: create the demo user through onboarding and seed the dashboard.

Runs inside the Home Assistant container next to it (see start.sh). Does nothing once onboarded.
"""
import asyncio
import json
import math
import os
import secrets
from datetime import datetime, timedelta, timezone

import aiohttp

URL = "http://127.0.0.1:8123"
# The public demo (deploy/): the owner gets a random password kept in /config, and visitors are a
# separate Demo user without admin rights, signed in by trusted_networks (deploy/configuration.yaml).
PUBLIC = os.environ.get("OPENUI_DEMO_PUBLIC") == "1"
CLIENT = f"{URL}/"
DASHBOARD = "openui-demo"
# The demo integration creates these areas but leaves its entities unassigned.
AREAS = {
    "living_room": [
        "light.ceiling_lights",
        "light.living_room_rgbww_lights",
        "climate.hvac",
        "cover.living_room_window",
        "fan.living_room_fan",
        "media_player.living_room",
        "switch.decorative_lights",
    ],
    "kitchen": ["light.kitchen_lights", "cover.kitchen_window", "media_player.kitchen"],
    "bedroom": ["light.bed_light", "cover.bedroom_curtains", "media_player.bedroom", "climate.ecobee"],
}


async def wait_ready(session: aiohttp.ClientSession) -> list:
    while True:
        try:
            async with session.get(f"{URL}/api/onboarding") as resp:
                if resp.status == 200:
                    return await resp.json()
        except aiohttp.ClientError:
            pass
        await asyncio.sleep(2)


# A template sensor with a fixed reading (configuration.yaml), not recorded, so its history is exactly this week.
METER = "sensor.home_energy_meter"
METER_READING = 4180.0
# The demo integration's own energy sensor would be a second, empty meter for the model to pick.
# Friendlier names than the demo platform's ("Hvac", "Living Room RGBWW Lights").
NAMES = {
    "climate.hvac": "Thermostat",
    "light.living_room_rgbww_lights": "Living Room Lamp",
    "light.entrance_color_white_lights": "Entrance Lights",
    "light.office_rgbw_lights": "Office Lights",
}
HIDDEN = ["sensor.total_energy_kwh"]


def week_of_statistics() -> list[dict]:
    """Eight days of hourly statistics so the energy and history demos have something to show."""
    end = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0) - timedelta(hours=1)
    # Eight days, so a seven-day window always has a day before it to count from.
    hours = [end - timedelta(hours=h) for h in range(24 * 8, -1, -1)]
    energy, total = [], 0.0
    temperature = []
    for i, start in enumerate(hours):
        local = (start.hour + 1) % 24
        # Evenings and mornings use more; a steady base load the rest of the time.
        use = 0.25 + (0.9 if 17 <= local <= 22 else 0.5 if 6 <= local <= 8 else 0.0) + 0.15 * math.sin(i)
        total += round(use, 3)
        energy.append({"start": start.isoformat(), "used": round(total, 3)})
        mean = 9 + 5 * math.sin((local - 9) / 24 * 2 * math.pi) + math.sin(i / 7)
        temperature.append({"start": start.isoformat(), "mean": round(mean, 1), "min": round(mean - 0.6, 1), "max": round(mean + 0.6, 1)})
    # The meter reads METER_READING now, so the week ends where its live state is.
    for row in energy:
        row["state"] = row["sum"] = round(METER_READING - total + row.pop("used"), 3)
    return [
        {
            "type": "recorder/import_statistics",
            "metadata": {"statistic_id": METER, "source": "recorder", "name": None, "unit_of_measurement": "kWh", "has_mean": False, "mean_type": 0, "has_sum": True, "unit_class": "energy"},
            "stats": energy,
        },
        {
            "type": "recorder/import_statistics",
            "metadata": {"statistic_id": "sensor.outside_temperature", "source": "recorder", "name": None, "unit_of_measurement": "°C", "has_mean": True, "mean_type": 1, "has_sum": False, "unit_class": "temperature"},
            "stats": temperature,
        },
    ]


class Ws:
    """A minimal websocket client: one call at a time."""

    def __init__(self, ws: aiohttp.ClientWebSocketResponse) -> None:
        self.ws = ws
        self.id = 0

    async def call(self, message: dict):
        self.id += 1
        await self.ws.send_json({"id": self.id, **message})
        reply = await self.ws.receive_json()
        if not reply.get("success"):
            print("openui demo setup:", message["type"], reply.get("error"))
        return reply.get("result")


async def seed(session: aiohttp.ClientSession, token: str, dashboard: dict) -> None:
    async with session.ws_connect(f"{URL}/api/websocket") as socket:
        await socket.receive_json()
        await socket.send_json({"type": "auth", "access_token": token})
        assert (await socket.receive_json())["type"] == "auth_ok"
        ws = Ws(socket)
        # Areas belong to devices: put each listed entity's device in its area.
        registry = {entry["entity_id"]: entry for entry in await ws.call({"type": "config/entity_registry/list"})}
        for area, entity_ids in AREAS.items():
            for entity_id in entity_ids:
                device = (registry.get(entity_id) or {}).get("device_id")
                if device:
                    await ws.call({"type": "config/device_registry/update", "device_id": device, "area_id": area})
        # Entities named after their device show the device's name: rename the device.
        for entity_id, name in NAMES.items():
            device = (registry.get(entity_id) or {}).get("device_id")
            if device:
                await ws.call({"type": "config/device_registry/update", "device_id": device, "name_by_user": name})
        for entity_id in HIDDEN:
            await ws.call({"type": "config/entity_registry/update", "entity_id": entity_id, "hidden_by": "user"})
        for message in week_of_statistics():
            await ws.call(message)
        await ws.call(
            {
                "type": "lovelace/dashboards/create",
                "url_path": DASHBOARD,
                "title": "OpenUI",
                "icon": "mdi:creation",
                "mode": "storage",
                "require_admin": False,
                "show_in_sidebar": True,
            }
        )
        await ws.call({"type": "lovelace/config/save", "url_path": DASHBOARD, "config": dashboard})
        # The look: Inter for the theme, then the theme itself (dark only, so browsers open in dark).
        await ws.call({"type": "lovelace/resources/create", "res_type": "css", "url": "/local/openui-theme/fonts.css"})
        await ws.call({"type": "call_service", "domain": "frontend", "service": "set_theme", "service_data": {"name": "OpenUI Home"}})
        # Open the OpenUI dashboard first, for every user.
        await ws.call({"type": "frontend/set_system_data", "key": "core", "value": {"default_panel": DASHBOARD}})
        if PUBLIC:
            # Home Assistant 2026.12 moves the http: YAML (the reverse-proxy settings) into a pending
            # config and reverts it after five minutes unless an admin promotes it.
            await ws.call({"type": "http/config/promote"})
            demo = await ws.call({"type": "config/auth/create", "name": "Demo", "group_ids": ["system-users"], "local_only": False})
            user_id = demo["user"]["id"]
            with open("/config/trusted_users.yaml", "w", encoding="utf-8") as file:
                file.write(f'"0.0.0.0/0": ["{user_id}"]\n"::/0": ["{user_id}"]\n')
            # trusted_users is read at start: restart once to sign visitors in as Demo. The restart
            # closes this socket, so the call gets no reply.
            ws.id += 1
            await socket.send_json({"id": ws.id, "type": "call_service", "domain": "homeassistant", "service": "restart", "service_data": {}})


def owner() -> dict:
    """The onboarding user: the local demo's documented login, or a random admin for the public demo."""
    if not PUBLIC:
        return {"name": "Demo", "username": "demo", "password": "openui-demo"}
    password = secrets.token_urlsafe(24)
    path = "/config/admin-password.txt"
    with open(os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as file:
        file.write(f"admin {password}\n")
    return {"name": "Admin", "username": "admin", "password": password}


async def main() -> None:
    async with aiohttp.ClientSession() as session:
        steps = await wait_ready(session)
        if any(step["step"] == "user" and step["done"] for step in steps):
            return
        async with session.post(
            f"{URL}/api/onboarding/users",
            json={"client_id": CLIENT, **owner(), "language": "en"},
        ) as resp:
            code = (await resp.json())["auth_code"]
        async with session.post(
            f"{URL}/auth/token",
            data={"grant_type": "authorization_code", "code": code, "client_id": CLIENT},
        ) as resp:
            token = (await resp.json())["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        for step, body in (
            ("core_config", {}),
            ("analytics", {}),
            ("integration", {"client_id": CLIENT, "redirect_uri": f"{CLIENT}?auth_callback=1"}),
        ):
            async with session.post(f"{URL}/api/onboarding/{step}", json=body, headers=headers) as resp:
                await resp.read()
        # The demo integration adds its entities after onboarding opens; wait for them.
        for _ in range(60):
            async with session.get(f"{URL}/api/states/light.ceiling_lights", headers=headers) as resp:
                if resp.status == 200:
                    break
            await asyncio.sleep(2)
        with open("/demo/dashboard.json", encoding="utf-8") as file:
            dashboard = json.load(file)
        await seed(session, token, dashboard)
        print("openui demo setup: onboarded and seeded the dashboard")


asyncio.run(main())
