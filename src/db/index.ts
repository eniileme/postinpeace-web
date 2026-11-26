import { parseEnv } from "@neon/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import config from "../../neon";
import * as schema from "./schema";

const { postgres } = parseEnv(config, ["DATABASE_URL"]);

const globalForDb = globalThis as unknown as {
  __postInPeacePool?: Pool;
};

function createPool() {
  const pool = new Pool({ connectionString: postgres.databaseUrl });
  // Neon scale-to-zero can close idle connections; keep the process alive.
  pool.on("error", (error) => {
    console.error("Postgres pool error:", error.message);
  });
  return pool;
}

export const pool = globalForDb.__postInPeacePool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__postInPeacePool = pool;
}

export const db = drizzle(pool, { schema });
