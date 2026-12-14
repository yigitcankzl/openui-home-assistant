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

/** What the integration says about live answers here (openui/limits). */
export interface Limits {
  public: boolean;
  live: boolean;
  /** Live answers left for this visitor; null means no limit. */
  left: number | null;
  max_prompt: number | null;
  /** A model is configured at all. */
  model?: boolean;
}

/** A refused or failed request; `limited` when a public-instance limit refused it. */
export class GenerateError extends Error {
  constructor(message: string, readonly limited = false, readonly limits?: Limits) {
    super(message);
  }
}

type StreamEvent =
  | { type: "chunk"; text: string }
  | { type: "done"; model?: string; limits?: Limits }
  | { type: "error"; message: string; limited?: boolean; limits?: Limits };

/** The live-answer limits of this instance, or null from an integration that has none. */
export async function fetchLimits(hass: Hass): Promise<Limits | null> {
  try {
    return await hass.callWS<Limits>({ type: "openui/limits" });
  } catch {
    return null;
  }
}

export function generate(hass: Hass, request: GenerateRequest, onChunk: (text: string) => void): { done: Promise<{ model: string; limits?: Limits }>; cancel: () => void } {
  let unsubscribe: (() => void) | undefined;
  let cancelled = false;
  const done = new Promise<{ model: string; limits?: Limits }>((resolve, reject) => {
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
          else if (event.type === "done") settle(() => resolve({ model: event.model ?? "model", limits: event.limits }));
          else if (event.type === "error") settle(() => reject(new GenerateError(event.message, Boolean(event.limited), event.limits)));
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
