#!/bin/sh
# Start the demo Home Assistant (demo/docker-compose.yml), run the checks that need a real one,
# then stop it again. On this machine run it through the heavy lock, see MACHINE-RULES.
#   scripts/ha-e2e.sh                 browser conformance in HA + e2e tests + screenshots
#   RECORD=all OPENUI_ENV_FILE=/path/to/model.env scripts/ha-e2e.sh
#                                     first re-record the replay demos with the live model
#   SHOOT=1 scripts/ha-e2e.sh         also retake the screenshots of scripts/shoot*.cjs
# Needs Playwright: PLAYWRIGHT=/path/to/playwright-core when it is not installed here.
set -eu
cd "$(dirname "$0")/.."
COMPOSE="docker compose -f demo/docker-compose.yml"
# Home Assistant serves the card from custom_components/openui/www: build it first.
npx vite build
$COMPOSE up -d
trap '$COMPOSE down' EXIT INT TERM
echo "waiting for Home Assistant…"
for i in $(seq 1 90); do
  if curl -fsS -o /dev/null http://localhost:8123/manifest.json; then break; fi
  sleep 2
done
# First boot onboards and seeds the dashboard in the background (demo/setup.py).
sleep 15
export HA_URL=http://localhost:8123
# RECORD=all re-records every demo; RECORD="evening-edit tour" only those.
rec() { case " ${RECORD:-} " in *" all "*|*" $1 "*) node scripts/record.cjs "$@" ;; esac; }
if [ -n "${RECORD:-}" ]; then
  rec evening "Evening mode" "set up evening mode for the living room"
  rec whats-on "What's on" "what lights and switches are on right now? let me turn them off"
  rec energy "Energy this week" "how much energy did we use this week? show the total, graph it and give me a table of kWh per day"
  rec tour "Spec tour" "$(node -e 'process.stdout.write(require("./demos/tour.json").prompt)')"
  rec evening-edit "Edit: add a gauge" "set up evening mode for the living room" "add a gauge for the outside temperature"
  npx vite build
  sleep 3
fi
# SHOOT=1 also retakes the README screenshots (docs/shots).
if [ -n "${SHOOT:-}" ]; then node scripts/shoot.cjs; node scripts/shoot-picker.cjs; fi
node scripts/browser-conformance.cjs
node scripts/e2e.cjs
