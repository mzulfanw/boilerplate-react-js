import { logger } from "../../lib/logger";
import { envSchema } from "./env-schema";

const parsed = envSchema.safeParse(import.meta.env);
if (!parsed.success) {
  logger.error("❌ Invalid environment variables:", undefined, parsed.error);
  throw new Error("Invalid environment variables");
}

const env = parsed.data;
export default env;
