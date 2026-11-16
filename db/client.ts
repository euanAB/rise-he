import { readFile } from "node:fs/promises"
import path from "node:path"
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "@/db/schema"

export type NoteDatabase = PostgresJsDatabase<typeof schema>

type Status =
  | { connected: true; db: NoteDatabase }
  | { connected: false; reason: "missing" | "unreachable" }

let client: ReturnType<typeof postgres> | null = null
let ready: Promise<void> | null = null

async function ensureTable(sql: ReturnType<typeof postgres>) {
  if (!ready) {
    ready = (async () => {
      const file = path.join(process.cwd(), "db", "migrations", "0000_screen_notes.sql")
      const statement = await readFile(file, "utf8")
      await sql.unsafe(statement)
    })()
  }
  await ready
}

export async function noteDatabase(): Promise<Status> {
  const url = process.env.DATABASE_URL
  if (!url) return { connected: false, reason: "missing" }
  try {
    if (!client) client = postgres(url, { max: 1, connect_timeout: 8 })
    await ensureTable(client)
    return { connected: true, db: drizzle(client, { schema }) }
  } catch {
    ready = null
    const failed = client
    client = null
    if (failed) void failed.end({ timeout: 1 }).catch(() => undefined)
    return { connected: false, reason: "unreachable" }
  }
}
