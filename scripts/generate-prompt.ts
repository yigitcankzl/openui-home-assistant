import { existsSync, writeFileSync } from "node:fs";
import { systemPrompt } from "../src/library/prompt";

// Committed copies: src/library for reading, the integration folder for the server to send.
for (const [edit, name] of [[false, "system_prompt.txt"], [true, "system_prompt_edit.txt"]] as const) {
  const prompt = systemPrompt(edit);
  for (const dir of ["src/library", "custom_components/openui"]) {
    if (!existsSync(dir)) continue;
    writeFileSync(`${dir}/${name}`, prompt);
  }
  console.log(`${name}: ${prompt.length} chars`);
}
