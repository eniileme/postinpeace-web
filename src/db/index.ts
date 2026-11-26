import { parseEnv } from "@neon/env";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import config from "../../neon";
import * as schema from "./schema";

type AppDatabase = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  __postInPeacePool?: Pool;
  __postInPeaceDb?: AppDatabase;
};

function createPool() {
  const { postgres } = parseEnv(config, ["DATABASE_URL"]);
  const pool = new Pool({ connectionString: postgres.databaseUrl });
  // Neon scale-to-zero can close idle connections; keep the process alive.
  pool.on("error", (error) => {
    console.error("Postgres pool error:", error.message);
  });
  return pool;
}

/**
 * Lazy DB access so `next build` can collect route data without DATABASE_URL.
 * Throws at request time if the env var is missing.
 */
export function getDb(): AppDatabase {
  if (globalForDb.__postInPeaceDb) {
    return globalForDb.__postInPeaceDb;
  }

  const pool = globalForDb.__postInPeacePool ?? createPool();
  const database = drizzle(pool, { schema });

  globalForDb.__postInPeacePool = pool;
  globalForDb.__postInPeaceDb = database;

  return database;
}

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}
