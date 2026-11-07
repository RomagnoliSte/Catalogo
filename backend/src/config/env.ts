import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(3001),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PRODUCT_PROVIDER: z.enum(["dummyjson", "fakestore"]).default("fakestore"),
  ENRICH_WITH_AUTO_PARTS: z
    .preprocess((val) => val === "true" || val === true, z.boolean())
    .default(true),
  DUMMYJSON_BASE_URL: z.string().url().default("https://dummyjson.com"),
  FAKESTORE_BASE_URL: z.string().url().default("https://fakestoreapi.com"),
  HTTP_TIMEOUT_MS: z.coerce.number().default(8000),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),
  JWT_SECRET: z.string().min(8).default("super_secret_jwt_key_aupecas"),
  JWT_EXPIRES_IN: z.string().default("24h"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Erro de validação das variáveis de ambiente:",
    parsedEnv.error.format(),
  );
  process.exit(1);
}

export const env = parsedEnv.data;
