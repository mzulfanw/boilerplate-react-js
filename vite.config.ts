import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { envSchema } from "./src/config/env/env-schema";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const parsed = envSchema.safeParse(env);

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.format());
    throw new Error("Invalid environment variables");
  }

  return {
    plugins: [react()],
  };
});
