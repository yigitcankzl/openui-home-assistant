/** The OpenUI 1.0 conformance fixtures and the library they are written against. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createLibrary, defineAction, defineComponent, markReactive, type Library, type LibraryJSONSchema } from "@openuidev/lang-core";
import * as z from "zod/v4";

type Dict = Record<string, unknown>;
type Params = { properties?: Dict };

export interface FixtureSpec {
  root: string;
  schema: LibraryJSONSchema & { $defs: Record<string, Params>; functions?: Record<string, Params>; actions?: Record<string, { params: Params }> };
  components: Record<string, { signature: string; description: string }>;
}

export function fixturesDir(): string {
  const dir = resolve(process.env.OPENUI_FIXTURES ?? "spec/fixtures/1.0");
  if (!existsSync(join(dir, "library.json"))) throw new Error(`No OpenUI fixtures at ${dir}. Set OPENUI_FIXTURES.`);
  return dir;
}

export const readFixture = (...parts: string[]) => readFileSync(join(fixturesDir(), ...parts), "utf8");

export const dirs = (...parts: string[]) =>
  readdirSync(join(fixturesDir(), ...parts), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

/** Every case as `area/name` with its files. */
export function fixtureCases(): { id: string; area: string; files: Record<string, string> }[] {
  return dirs().flatMap((area) =>
    dirs(area).map((name) => {
      const folder = join(fixturesDir(), area, name);
      const files = Object.fromEntries(readdirSync(folder).map((file) => [file, readFileSync(join(folder, file), "utf8")]));
      return { id: `${area}/${name}`, area, files };
    }),
  );
}

export const loadFixtureSpec = (): FixtureSpec => JSON.parse(readFixture("library.json")) as FixtureSpec;

/** Only the prop keys matter, plus the reactive mark on props whose signature says `$binding`. */
function props({ properties = {} }: Params, bindable = new Set<string>()) {
  return z.object(
    Object.fromEntries(
      Object.keys(properties).map((key) => {
        const schema = z.any();
        if (bindable.has(key)) markReactive(schema);
        return [key, schema];
      }),
    ),
  );
}

/** The fixture library, built the way lang-core's own conformance runners build it. */
export function createFixtureLibrary(spec = loadFixtureSpec()): Library {
  const library = createLibrary({
    components: Object.entries(spec.components).map(([name, { signature, description }]) =>
      defineComponent({
        name,
        description,
        props: props(spec.schema.$defs[name], new Set([...signature.matchAll(/(\w+)\??: \$binding</g)].map((m) => m[1]))),
        component: null,
      }),
    ),
    actions: Object.entries(spec.schema.actions ?? {}).map(([name, action]) => defineAction({ name, description: "", params: props(action.params) })) as never,
    root: spec.root,
  });
  return { ...library, toJSONSchema: () => spec.schema } as Library;
}
