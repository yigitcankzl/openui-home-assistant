import { defineConfig } from "vitest/config";

// The long streamed-equals-fresh run (npm run prefix). Not part of npm test.
export default defineConfig({
  test: { environment: "happy-dom", include: ["test/prefix/**/*.test.ts"], testTimeout: 1_800_000 },
});
