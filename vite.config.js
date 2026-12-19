import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    // 公网调试时经 Cloudflare 隧道访问，Vite 默认会按 Host 头拦截
    allowedHosts: [".zops.org.cn", ".trycloudflare.com"]
  },
  preview: { host: "0.0.0.0", port: 4173 },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        docs: resolve(__dirname, "docs.html"),
        brand: resolve(__dirname, "brand.html"),
        services: resolve(__dirname, "services.html")
      }
    }
  }
});
