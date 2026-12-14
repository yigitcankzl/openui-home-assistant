# Status (14 Dec 2026, round 2, branch `renderer-v2`)

Round 1 (12 Dec) shipped a 15-component library on Home Assistant cards; its status is in git history. Round 2 moved to
OpenUI's full default library and proved streaming in a real Home Assistant. Decisions are in [NOTES.md](NOTES.md).

## Round 2 tasks

| # | Task | State |
| --- | --- | --- |
| 1 | The 82 components of `@openuidev/react-ui` 0.20.3, themed with Home Assistant variables; entity components on `createCardElement`; vendored schemas + a test that names, signatures, descriptions, schemas and prompt equal upstream; 22 Home Assistant components on top | done |
| 2 | A placeholder per pending slot, sized for its component; Query skeletons (never "0 of 0"); layout-shift test | done |
| 3 | All 71 cases (59 level 1 + 12 level 2) through the real card element in Chromium, with DOM typing and clicking; streamed-equals-fresh at every prefix | done |
| 4 | Playwright e2e against the demo Home Assistant container; GitHub Actions CI | done |
| 5 | Live model on the public demo behind `OPENUI_PUBLIC_LIVE`, off by default, per-IP, daily and size limits | done (files only; server not touched) |
| 6 | README first screen, details in docs/HOW-IT-WORKS.md, HACS metadata | done |

## Numbers (each from a script in the repo)

| What | Result | Command |
| --- | --- | --- |
| Unit tests | 122 passed | `npm test` |
| Conformance, Node | level 1 59/59, renderer 55/55, level 2 12/12 | `npm run conformance` |
| Conformance, real card in Chromium | 59/59, 55/55, 12/12 | `npm run conformance:browser` |
| Conformance, real card inside Home Assistant 2026.12.2 | 59/59, 55/55, 12/12 | `scripts/ha-e2e.sh` |
| Streamed equals fresh | 108,962 (70 programs, chunk sizes 1 to 40) comparisons, 0 differences | `npm run prefix` |
| E2E against Home Assistant 2026.12.2 | 12/12 | `scripts/ha-e2e.sh` |
| Frame cost in Home Assistant | 0.56 to 1.02 ms per frame over the four recorded demos | `scripts/ha-e2e.sh` (`src/generated/e2e-ha.json`) |
| Integration (pytest in the HA image) | 19 passed | see docs/HOW-IT-WORKS.md#development |

## Screenshots (`docs/shots/`)

- `evening-*`, `whats-on-*`, `energy-*`, `tour-*`: each replay demo at start, mid-stream and done, on the demo dashboard
  (`scripts/shoot.cjs`); `whats-on-4-after-click.png` after a real service call; `evening-4-kept-reload.png` after
  Keep and a reload.
- `e2e-*.png`: from the e2e run, including `e2e-edit.png` (an edit patch merged) and `e2e-kept-reload.png`.
- `gallery-light.png`, `gallery-dark.png`: all 82 default components and the Home Assistant cards inside Home
  Assistant, light and dark theme.
- `record-*.png`: the live model's answers as they were recorded.

## Not done / known limits

- Not deployed by this round: the public demo update is prepared (`scripts/deploy-bundle.sh`) and the steps are in
  the round's report. Live answers there stay off until `OPENUI_PUBLIC_LIVE=1`.
- One page error on every Home Assistant page load comes from the frontend's own `app.js`
  ("reading 'addEventListener'"), before any OpenUI card is drawn.
- Query data that arrives after the stream can still resize what reads it (a list of tiles growing to its real
  length). The e2e test reports those moves (`movedAfterStream`) without failing on them.
- Keep needs a storage-mode dashboard and an admin user; otherwise it copies the program to the clipboard.
- Replay demos are unedited model output; the model sometimes makes a weaker choice (an unneeded Refresh button).
