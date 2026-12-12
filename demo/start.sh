#!/bin/sh
# Onboard once and seed the dashboard in the background, then start Home Assistant as usual.
python3 /demo/setup.py &
exec /init
