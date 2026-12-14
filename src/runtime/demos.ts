/** Recorded streams, replayed with their original timing so the card streams without a model. */
import evening from "../../demos/evening.json";
import whatsOn from "../../demos/whats-on.json";
import energy from "../../demos/energy.json";
import tour from "../../demos/tour.json";

export interface Recording {
  id: string;
  title: string;
  prompt: string;
  /** How it was made: the model that wrote it, or "hand-written". */
  source: string;
  /** [milliseconds since the previous chunk, text]. */
  chunks: [number, string][];
  /** An edit: the program on screen when the edit was asked (the chunks are the model's patch). */
  base?: string;
  /** The request that produced `base`. */
  basePrompt?: string;
}

export const DEMOS = [evening, whatsOn, energy, tour] as Recording[];

export const demoById = (id: string | undefined) => DEMOS.find((demo) => demo.id === id);

/** Push each chunk after its recorded delay (scaled). Stops early when `cancelled` turns true. */
export async function replay(
  recording: Recording,
  push: (text: string) => void,
  options: { speed?: number; cancelled?: () => boolean; sleep?: (ms: number) => Promise<void> } = {},
): Promise<boolean> {
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const speed = options.speed ?? 1;
  for (const [delay, text] of recording.chunks) {
    if (delay > 0) await sleep(delay / speed);
    if (options.cancelled?.()) return false;
    push(text);
  }
  return true;
}
