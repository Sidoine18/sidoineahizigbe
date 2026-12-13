import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Separate deployment target: the normal Lovable configuration stays unchanged.
export default defineConfig({
  tanstackStart: { server: { entry: "server" } },
  nitro: { preset: "vercel" },
});