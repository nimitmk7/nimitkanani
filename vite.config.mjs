import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

function jsxInJsPlugin() {
  return {
    name: "jsx-in-js",
    enforce: "pre",
    async transform(code, id) {
      if (!/\/src\/.*\.js$/.test(id)) {
        return null;
      }
      const result = await transformWithOxc(code, id, {
        lang: "jsx",
        jsx: { runtime: "automatic" },
      });
      return {
        code: result.code,
        map: result.map,
      };
    },
  };
}

export default defineConfig({
  base: "/nimitkanani/",
  plugins: [jsxInJsPlugin(), react()],
  build: {
    outDir: "build",
  },
  server: {
    port: 3000,
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ["import"],
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    globals: true,
  },
});
