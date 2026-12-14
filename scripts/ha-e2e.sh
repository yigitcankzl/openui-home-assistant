#!/bin/sh
# Start the demo Home Assistant (demo/docker-compose.yml), run the checks that need a real one,
# then stop it again. On this machine run it through the heavy lock, see MACHINE-RULES.
#   scripts/ha-e2e.sh                 browser conformance in HA + e2e tests + screenshots
#   RECORD=1 OPENUI_ENV_FILE=/path/to/model.env scripts/ha-e2e.sh
#                                     first re-record the replay demos with the live model
# Needs Playwright: PLAYWRIGHT=/path/to/playwright-core when it is not installed here.
set -eu
cd "$(dirname "$0")/.."
COMPOSE="docker compose -f demo/docker-compose.yml"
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
if [ "${RECORD:-}" = "1" ]; then
  node scripts/record.cjs evening "Evening mode" "set up evening mode for the living room"
  node scripts/record.cjs whats-on "What's on" "what lights and switches are on right now? let me turn them off"
  node scripts/record.cjs energy "Energy this week" "how much energy did we use this week? show the total, graph it and give me a table of kWh per day"
  node scripts/record.cjs tour "Spec tour" "$(node -e 'process.stdout.write(require("./demos/tour.json").prompt)')"
  node scripts/record.cjs evening-edit "Edit: add the kitchen" "set up evening mode for the living room" "add the kitchen lights and a button that turns everything off"
  npx vite build
  sleep 3
fi
node scripts/browser-conformance.cjs
node scripts/e2e.cjs
