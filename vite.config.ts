import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // /api 요청을 Python 로컬 서버(8000 포트)로 중계해 CORS 오류 방지
    proxy: {
      "/api": { target: "http://localhost:8000" },
    },
  },
});
