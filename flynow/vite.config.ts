import { brand } from "./src/config/brand.ts";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "brand",
      transformIndexHtml(html) {
        return html
          .replaceAll("%title%", brand.name + " · " + brand.title)
          .replace("%desc%", brand.description)
          .replace("%icon%", brand.icon);
      },
    },
  ],
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
});
