import { z } from "zod";

export const envSchema = z.object({
  VITE_BACKEND_ENDPOINT: z.string(),
  VITE_ENVIRONMENT: z.enum(["development", "staging", "production"]),
  VITE_API_TIMEOUT: z.coerce.number().int().positive().default(8000),
});
