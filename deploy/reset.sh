#!/bin/sh
# Back to a fresh demo home (run nightly from cron). On boot demo/setup.py onboards and seeds it
# again, about a minute, so the energy week always ends today. Home Assistant writes config/ as
# root, so the image itself empties it.
set -eu
cd "$(dirname "$0")"
docker compose stop ha
docker run --rm --entrypoint sh -v "$PWD/config:/c" ghcr.io/home-assistant/home-assistant:2026.12.2 \
  -c 'find /c -mindepth 1 -delete'
cp -r config.pristine/. config/
docker compose up -d ha
