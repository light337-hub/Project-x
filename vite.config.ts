import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Secrets must never be injected into browser bundles.
// Gemini calls must be routed through a trusted server-side endpoint.
export default defineConfig({
  plugins: [react()],
});
