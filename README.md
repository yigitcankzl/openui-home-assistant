# OpenUI for Home Assistant

**Ask your home for a screen. It streams in as Home Assistant's own cards, stays live, and Keep makes it a normal
dashboard card.**

![Evening mode, streamed from a recorded model answer into Home Assistant's own cards](docs/shots/evening-3-done.png)

```sh
git clone https://github.com/yigitcankzl/openui-home-assistant && docker compose -f openui-home-assistant/demo/docker-compose.yml up -d
```

Then open <http://localhost:8123> (first boot takes about a minute). Live demo: <https://openui-ha.yigitcankzl.dev>.
For your own Home Assistant, add this repo to HACS as a custom integration ([install](docs/HOW-IT-WORKS.md#install-in-your-home-assistant)).

| Proof | Number | Rerun |
| --- | --- | --- |
| Components | all **82** of OpenUI's default library (react-ui 0.20.3, schemas checked equal to upstream) + **22** Home Assistant components, 21 of them on its built-in cards | `npm test` |
| Conformance through the real card | **71/71** (59 level 1 + 12 level 2) in Chromium, and the same **71/71** inside Home Assistant 2026.12.2 | `npm run conformance:browser`, `scripts/ha-e2e.sh` |
| Streamed equals fresh | **108,962** prefix comparisons (tree and DOM) over 70 programs, 40 chunk sizes, 0 differences | `npm run prefix` |
| Frame cost in real Home Assistant | **0.56–1.02 ms** per frame (4 recorded demos) | `scripts/ha-e2e.sh` |
| Placeholders, on by default | one per pending slot, sized for its component; **0** shown sections moved while chunks arrived (4 demos, e2e **12/12**) | `scripts/ha-e2e.sh` |

How it works, the component mapping, install, the live-model limits of the public demo, screenshots and every
test: **[docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md)**. Video (61 s, recorded before the 82-component library):
<https://youtu.be/psOQxfjjaao>. MIT licensed.
