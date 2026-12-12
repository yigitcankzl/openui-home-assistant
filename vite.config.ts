import { defineConfig } from "vite";

// One ES module the integration serves at /openui/openui-card.js.
export default defineConfig({
  build: {
    lib: { entry: "src/main.ts", formats: ["es"], fileName: () => "openui-card.js" },
    outDir: "custom_components/openui/www",
    emptyOutDir: false,
    target: "es2022",
    sourcemap: false,
  },
});
