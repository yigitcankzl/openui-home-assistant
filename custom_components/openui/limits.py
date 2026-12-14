"""Limits for live model requests on a public instance.

A public demo (``OPENUI_DEMO_PUBLIC=1``) answers with the live model only when
``OPENUI_PUBLIC_LIVE=1`` too; it is off by default. When on, every request counts against:

    OPENUI_LIMIT_PER_IP_HOUR   requests per client IP in the last hour      (default 5)
    OPENUI_LIMIT_PER_DAY       requests for the whole instance in 24 hours   (default 100)
    OPENUI_MAX_PROMPT_CHARS    characters in the typed request               (default 400)
    OPENUI_MAX_REQUEST_CHARS   prompt + current program + errors             (default 20000)

``OPENUI_RATE_LIMIT_PER_HOUR`` (one budget per hour for the instance) still applies anywhere it
is set. A private install sets none of these and has no limits. Counters live in memory; the
nightly reset restarts Home Assistant, which clears them.
"""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass, field
import json
import os
import time
from typing import Any

HOUR = 3600
DAY = 24 * HOUR

OFF_MESSAGE = "Live answers are off on this public demo. Try a recorded answer below."
IP_MESSAGE = "You have used this hour's live answers ({limit}). Try a recorded answer, or come back later."
DAY_MESSAGE = "This public demo has used today's live answers ({limit}). Try a recorded answer below."
HOURLY_MESSAGE = (
    "This public demo has used its live model requests for this hour. "
    "Try a replay demo, or ask again later."
)
PROMPT_MESSAGE = "Please keep the request under {limit} characters."
SIZE_MESSAGE = "This screen is too large to edit live here ({size} characters, limit {limit})."


def _int(name: str, default: int) -> int:
    try:
        return int(os.environ.get(name) or default)
    except ValueError:
        return default


@dataclass
class Settings:
    """The limits from the environment, read on each request (tests change them)."""

    public: bool
    live: bool
    per_ip_hour: int
    per_day: int
    per_hour: int
    max_prompt: int
    max_request: int

    @classmethod
    def from_env(cls) -> Settings:
        public = os.environ.get("OPENUI_DEMO_PUBLIC") == "1"
        return cls(
            public=public,
            live=not public or os.environ.get("OPENUI_PUBLIC_LIVE") == "1",
            per_ip_hour=_int("OPENUI_LIMIT_PER_IP_HOUR", 5) if public else 0,
            per_day=_int("OPENUI_LIMIT_PER_DAY", 100) if public else 0,
            per_hour=_int("OPENUI_RATE_LIMIT_PER_HOUR", 0),
            max_prompt=_int("OPENUI_MAX_PROMPT_CHARS", 400) if public else 0,
            max_request=_int("OPENUI_MAX_REQUEST_CHARS", 20000) if public else 0,
        )


@dataclass
class Counters:
    """Request times: for the instance, and by client IP."""

    all: deque[float] = field(default_factory=deque)
    by_ip: dict[str, deque[float]] = field(default_factory=dict)

    def prune(self, now: float) -> None:
        while self.all and now - self.all[0] >= DAY:
            self.all.popleft()
        for ip in list(self.by_ip):
            stamps = self.by_ip[ip]
            while stamps and now - stamps[0] >= HOUR:
                stamps.popleft()
            if not stamps:
                del self.by_ip[ip]

    def last_hour(self, now: float) -> int:
        return sum(1 for t in self.all if now - t < HOUR)


def _left(limit: int, used: int) -> int | None:
    return None if limit <= 0 else max(0, limit - used)


def status(counters: Counters, settings: Settings, ip: str | None, now: float | None = None) -> dict[str, Any]:
    """What the card shows: whether live answers are on and how many are left."""
    now = time.monotonic() if now is None else now
    counters.prune(now)
    ip_used = len(counters.by_ip.get(ip or "", ()))
    left = [
        n
        for n in (
            _left(settings.per_ip_hour, ip_used),
            _left(settings.per_day, len(counters.all)),
            _left(settings.per_hour, counters.last_hour(now)),
        )
        if n is not None
    ]
    return {
        "public": settings.public,
        "live": settings.live,
        "left": min(left) if left else None,
        "per_ip_hour": settings.per_ip_hour or None,
        "per_day": settings.per_day or None,
        "max_prompt": settings.max_prompt or None,
    }


def check(
    counters: Counters, settings: Settings, ip: str | None, msg: dict[str, Any], now: float | None = None
) -> str | None:
    """Count one request. Returns why it is refused, or None when it may call the model."""
    now = time.monotonic() if now is None else now
    if not settings.live:
        return OFF_MESSAGE
    prompt = msg.get("prompt", "")
    if settings.max_prompt and len(prompt) > settings.max_prompt:
        return PROMPT_MESSAGE.format(limit=settings.max_prompt)
    if settings.max_request:
        size = len(prompt) + len(msg.get("program") or "") + len(json.dumps(msg.get("errors") or []))
        if size > settings.max_request:
            return SIZE_MESSAGE.format(size=size, limit=settings.max_request)
    counters.prune(now)
    key = ip or ""
    if settings.per_ip_hour and len(counters.by_ip.get(key, ())) >= settings.per_ip_hour:
        return IP_MESSAGE.format(limit=settings.per_ip_hour)
    if settings.per_day and len(counters.all) >= settings.per_day:
        return DAY_MESSAGE.format(limit=settings.per_day)
    if settings.per_hour and counters.last_hour(now) >= settings.per_hour:
        return HOURLY_MESSAGE
    counters.all.append(now)
    if settings.per_ip_hour:
        counters.by_ip.setdefault(key, deque()).append(now)
    return None
