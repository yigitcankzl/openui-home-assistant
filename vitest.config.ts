import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    include: ["test/**/*.test.ts"],
    // The long streamed-equals-fresh run has its own config: npm run prefix.
    exclude: ["test/prefix/**", "node_modules/**"],
  },
});
