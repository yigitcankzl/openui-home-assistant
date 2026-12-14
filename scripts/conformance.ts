/**
 * OpenUI 1.0 conformance, level 1 (program cases) through lang-core with the fixture library.
 * Prints pass/fail per area and exits 1 when a case fails. The comparison is
 * src/conformance/level1.ts; the browser run through the card is scripts/browser-conformance.cjs,
 * level 2 and the renderer check also run in vitest (test/conformance.test.ts).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createStreamingParser, mergeStatements } from "@openuidev/lang-core";
import { Level1, checkValidation, statementNames } from "../src/conformance/level1";
import { fixtureCases, loadFixtureSpec } from "../test/fixture";

type Dict = Record<string, unknown>;
const level1 = new Level1(loadFixtureSpec());
const { schema, root } = level1.spec;

function runProgram(id: string, files: Record<string, string>): string[] {
  const expected = JSON.parse(files["expected.json"]) as Dict;
  if (files["chunks.json"]) {
    const chunks = JSON.parse(files["chunks.json"]) as string[];
    const parser = createStreamingParser(schema, root);
    chunks.forEach((chunk, index) => parser.push(chunk, index === chunks.length - 1));
    return [
      ...level1.check(id, expected, parser.getResult(true)).map((diff) => `streamed ${diff}`),
      ...level1.check(id, expected, level1.parse(chunks.join(""))).map((diff) => `batch ${diff}`),
    ];
  }
  const patch = files["patch.oui"];
  if (patch === undefined) return level1.check(id, expected, level1.parse(files["input.oui"]));
  const merged = mergeStatements(files["input.oui"], patch);
  return level1.check(id, expected, level1.parse(merged), statementNames(merged));
}

const perArea: Record<string, { passed: number; failed: number }> = {};
let failed = 0;
for (const { id, area, files } of fixtureCases()) {
  const diffs = files["validation.json"] ? checkValidation(files) : runProgram(id, files);
  const counts = (perArea[area] ??= { passed: 0, failed: 0 });
  if (diffs.length) {
    counts.failed += 1;
    failed += 1;
    console.error(`FAIL ${id}`);
    for (const diff of diffs) console.error(`  ${diff}`);
  } else counts.passed += 1;
}
for (const [area, { passed, failed: bad }] of Object.entries(perArea)) console.log(`${area.padEnd(11)} ${passed} pass, ${bad} fail`);
const passed = Object.values(perArea).reduce((sum, area) => sum + area.passed, 0);
console.log(`level 1     ${passed} pass, ${failed} fail`);
const stampPath = resolve("src/generated/conformance-level1.json");
mkdirSync(dirname(stampPath), { recursive: true });
writeFileSync(stampPath, `${JSON.stringify({ passed, failed, areas: perArea }, null, 2)}\n`);
if (failed) process.exit(1);
