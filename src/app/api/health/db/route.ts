import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";

/** Proves the Neon Postgres connection is live. */
export async function GET() {
  try {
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
