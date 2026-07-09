import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://parquedelasaludpy.com",
  build: {
    // 输出到无下划线前缀的 assets 目录，避免部分托管环境对 _astro 等
    // 下划线目录做 SPA 兜底，导致 CSS/JS 被返回成 HTML 而整页无样式。
    assets: "assets",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
