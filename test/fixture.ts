/** The OpenUI 1.0 conformance fixtures and the library they are written against. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Library } from "@openuidev/lang-core";
import { libraryFromSpec, type FixtureSpec } from "../src/conformance/level1";

export type { FixtureSpec };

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

/** The fixture library, built the way lang-core's own conformance runners build it. */
export const createFixtureLibrary = (spec = loadFixtureSpec()): Library => libraryFromSpec(spec);
