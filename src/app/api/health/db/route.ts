import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/db";

/** Proves the Neon Postgres connection is live. */
export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        service: "postgres",
        message: "DATABASE_URL is not configured.",
      },
      { status: 503 },
    );
  }

  try {
    const db = getDb();
    const result = await db.execute<{
      ok: number;
      version: string;
      now: string;
    }>(sql`SELECT 1 AS ok, version() AS version, now()::text AS now`);

    const row = result.rows[0];

    return NextResponse.json({
      ok: true,
      service: "postgres",
      result: row?.ok === 1,
      version: row?.version,
      now: row?.now,
    });
  } catch (error) {
    console.error("Database health check failed:", error);
    return NextResponse.json(
      {
        ok: false,
        service: "postgres",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 503 },
    );
  }
}
