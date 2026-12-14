/** Render a program once, finished, through the session and renderer, against a fake hass. */
import { Session } from "../src/runtime/session";
import { TreeRenderer } from "../src/render/renderer";
import { fakeHass, stubHelpers } from "./fake-hass";

export function draw(program: string, options: { compact?: boolean; hass?: unknown; tools?: Record<string, (args: Record<string, unknown>) => unknown> } = {}) {
  const helpers = stubHelpers();
  const root = document.createElement("div");
  document.body.append(root);
  const events: unknown[] = [];
  let renderer!: TreeRenderer;
  const redraw = () => {
    const frame = session.frame(program, false);
    renderer.render(frame.root, { helpers, hass: options.hass ?? fakeHass(), view: frame.view, pending: frame.pending, compact: options.compact });
    return frame;
  };
  const session: Session = new Session({
    tools: options.tools ? () => options.tools as never : undefined,
    onAction: (event) => events.push(event),
    onChange: () => queueMicrotask(redraw),
  });
  renderer = new TreeRenderer(root, () => queueMicrotask(redraw));
  const frame = redraw();
  return { root, renderer, helpers, session, events, frame, redraw };
}
