import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { isSupabaseConfigured } from "@/lib/env";

export async function GET(request: Request) {
  const expectedSecret = process.env.KAIZEN_HEALTH_SECRET?.trim();
  if (expectedSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${expectedSecret}`) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const supabase = isSupabaseConfigured() ? "configured" : "unconfigured";
  const db = getDb();

  if (!db) {
    return NextResponse.json(
      {
        ok: true,
        service: "kaizen",
        supabase,
        database: "unconfigured",
        timestamp: new Date().toISOString(),
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    await db.execute(sql`SELECT 1`);
    return NextResponse.json(
      {
        ok: true,
        service: "kaizen",
        supabase,
        database: "connected",
        timestamp: new Date().toISOString(),
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Health check database ping failed:", error);
    return NextResponse.json(
      {
        ok: false,
        service: "kaizen",
        supabase,
        database: "error",
        timestamp: new Date().toISOString(),
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
