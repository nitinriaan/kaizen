import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getDatabaseUrl } from "@/lib/env";
import * as schema from "./schema";

type KaizenDb = PostgresJsDatabase<typeof schema>;

declare global {
  var __kaizenPgClient: ReturnType<typeof postgres> | undefined;
  var __kaizenDb: KaizenDb | undefined;
}

/**
 * Lazily returns the Drizzle database instance.
 * Returns null when DATABASE_URL is not configured yet so builds and first deploys succeed cleanly.
 */
export function getDb(): KaizenDb | null {
  const url = getDatabaseUrl();
  if (!url) return null;

  if (!globalThis.__kaizenDb) {
    // prepare: false is required for Supabase Transaction Pooler (port 6543)
    const client =
      globalThis.__kaizenPgClient ??
      postgres(url, {
        prepare: false,
        max: 5,
        idle_timeout: 20,
        connect_timeout: 10,
      });

    globalThis.__kaizenPgClient = client;
    globalThis.__kaizenDb = drizzle(client, { schema });
  }

  return globalThis.__kaizenDb;
}

export type { KaizenDb };
