/**
 * The model path. The card never sees a key: it calls the `openui/generate` websocket command of
 * the openui integration, which streams the completion back as subscription events.
 */
import type { Hass } from "./tools";

export interface GenerateRequest {
  prompt: string;
  context?: string;
  /** The program on screen: present means the reply is a patch. */
  program?: string;
  /** lang-core errors in that program, for the one self-heal retry. */
  errors?: { code: string; statementId?: string; message: string; hint?: string }[];
}

type StreamEvent = { type: "chunk"; text: string } | { type: "done"; model?: string } | { type: "error"; message: string };

export function generate(hass: Hass, request: GenerateRequest, onChunk: (text: string) => void): { done: Promise<string>; cancel: () => void } {
  let unsubscribe: (() => void) | undefined;
  let cancelled = false;
  const done = new Promise<string>((resolve, reject) => {
    if (!hass.connection) return reject(new Error("Not connected to Home Assistant."));
    const settle = (fn: () => void) => {
      fn();
      unsubscribe?.();
    };
    hass.connection
      .subscribeMessage(
        (raw) => {
          const event = raw as StreamEvent;
          if (event.type === "chunk") onChunk(event.text);
          else if (event.type === "done") settle(() => resolve(event.model ?? "model"));
          else if (event.type === "error") settle(() => reject(new Error(event.message)));
        },
        { type: "openui/generate", ...request },
      )
      .then((unsub) => {
        unsubscribe = unsub;
        if (cancelled) unsub();
      }, reject);
  });
  return {
    done,
    cancel: () => {
      cancelled = true;
      unsubscribe?.();
    },
  };
}
