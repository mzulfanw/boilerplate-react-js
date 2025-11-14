import { z } from "zod";

export const envSchema = z.object({
  VITE_BACKEND_ENDPOINT: z.string(),
  VITE_ENVIRONMENT: z.enum(["development", "staging", "production"]),
});
