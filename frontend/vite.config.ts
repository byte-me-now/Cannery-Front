import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import svgr from "vite-plugin-svgr";

const injectPreconnect = (origin: string | null): Plugin => ({
  name: "inject-preconnect",
  transformIndexHtml(html) {
    if (!origin) return html;
    const tag = `<link rel="preconnect" href="${origin}" />\n    <link rel="dns-prefetch" href="${origin}" />`;
    return html.replace("<!-- API preconnect is injected at build time via vite.config.ts -->", tag);
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const apiUrl = env.VITE_API_URL ?? "";
  const apiOrigin = apiUrl ? new URL(apiUrl).origin : null;

  return {
    plugins: [
      react(),
      svgr({
        include: "**/*.svg",
        svgrOptions: { exportType: "default", ref: true },
      }),
      injectPreconnect(apiOrigin),
    ],
    resolve: {
      alias: {
        src: path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 3000,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            "vendor-react": ["react", "react-dom", "react-router-dom"],
            "vendor-ui": ["@heroui/react", "framer-motion"],
            "vendor-i18n": ["i18next", "react-i18next"],
            "vendor-misc": ["axios", "zustand", "lucide-react"],
          },
        },
      },
      chunkSizeWarningLimit: 600,
    },
  };
});
