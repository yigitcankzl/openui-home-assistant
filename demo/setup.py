"""First boot of the demo: create the demo user through onboarding and seed the dashboard.

Runs inside the Home Assistant container next to it (see start.sh). Does nothing once onboarded.
"""
import asyncio
import json

import aiohttp

URL = "http://127.0.0.1:8123"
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
        # Open the OpenUI dashboard first, for every user.
        await ws.call({"type": "frontend/set_system_data", "key": "core", "value": {"default_panel": DASHBOARD}})


async def main() -> None:
    async with aiohttp.ClientSession() as session:
        steps = await wait_ready(session)
        if any(step["step"] == "user" and step["done"] for step in steps):
            return
        async with session.post(
            f"{URL}/api/onboarding/users",
            json={"client_id": CLIENT, "name": "Demo", "username": "demo", "password": "openui-demo", "language": "en"},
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
