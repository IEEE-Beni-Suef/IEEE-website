import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  build: {
    // Never inline images as base64. With SSR an inlined image ends up twice
    // (in the server-rendered HTML and in the JS bundle) and can't be cached
    // on its own. Small hashed files are cheap over HTTP/2.
    assetsInlineLimit: 0,
  },
  optimizeDeps: {
    // framer-motion & motion are ESM-native — pre-bundling them breaks chunk hashes
    exclude: ["framer-motion", "motion"],
    // Pre-include everything else so Vite bundles them all at startup,
    // preventing mid-session re-optimization and chunk hash mismatches
    include: [
      "react",
      "react-dom",
      "react-router",
      "react-redux",
      "@reduxjs/toolkit",
      "@tanstack/react-query",
      "@tanstack/react-query-devtools",
      "axios",
      "zod",
      "react-hook-form",
      "@hookform/resolvers",
      "react-hot-toast",
      "lucide-react",
      "react-markdown",
      "remark-gfm",
      "@gradio/client",
    ],
  },
  server: {
    proxy: {
      "/api": {
        target: "https://ieee.runasp.net",
        changeOrigin: true,
      },
    },
  },
});
