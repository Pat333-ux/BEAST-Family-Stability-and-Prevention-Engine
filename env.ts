
import "dotenv/config";
import { z } from "zod";

const booleanFromEnv = z
  .enum(["true", "false"])
  .default("false")
  .transform((value) => value === "true");

const environmentSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce.number().int().min(1).max(65535).default(8080),

  APP_NAME: z
    .string()
    .min(1)
    .default("BEAST-Family-Stability-and-Prevention-Engine"),

  API_VERSION: z.string().default("v1"),

  DATABASE_URL: z.string().min(1),

  JWT_SECRET: z.string().min(32),

  API_KEY_SECRET: z.string().min(32),

  ENCRYPTION_KEY: z.string().min(32),

  CORS_ORIGIN: z.string().default("http://localhost:3000"),

  LOG_LEVEL: z
    .enum(["debug", "info", "warn", "error"])
    .default("info"),

  GOOGLE_CLOUD_PROJECT: z.string().optional(),

  GOOGLE_CLOUD_REGION: z.string().default("us-central1"),

  RESOURCE_MATCHING_ENABLED: booleanFromEnv,

  REFERRAL_TRACKING_ENABLED: booleanFromEnv,

  EARLY_WARNING_ENABLED: booleanFromEnv,

  AUDIT_LOGGING_ENABLED: booleanFromEnv,

  DATA_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650)
    .default(365),

  HOUSEHOLD_DATA_ENCRYPTION_ENABLED: booleanFromEnv,

  LUCR_INTEGRATION_ENABLED: booleanFromEnv,

  BEAST_CORE_API_URL: z.string().url().optional().or(z.literal("")),

  MUNISIBLE_TASK_FORCE_API_URL: z.string().url().optional().or(z.literal(""))
});

const parsedEnvironment = environmentSchema.safeParse(process.env);

if (!parsedEnvironment.success) {
  console.error(
    "BEAST configuration validation failed:",
    z.treeifyError(parsedEnvironment.error)
  );

  throw new Error(
    "Application startup blocked: invalid environment configuration."
  );
}

export const env = Object.freeze(parsedEnvironment.data);

export type Environment = typeof env;

export const isProduction = env.NODE_ENV === "production";
export const isDevelopment = env.NODE_ENV === "development";
export const isTest = env.NODE_ENV === "test";
