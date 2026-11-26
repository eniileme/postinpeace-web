import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// neon deploy / env pull writes .env.local (or .env if that file exists)
config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  // Migrations need the direct (non-pooled) connection
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED!,
  },
});
