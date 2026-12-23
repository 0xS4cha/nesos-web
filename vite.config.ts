import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// SITE_BASE is the folder the page is served from, such as /nesos/ on GitHub Pages.
export default defineConfig({ base: process.env.SITE_BASE ?? "/", plugins: [react(), tailwindcss()] });
