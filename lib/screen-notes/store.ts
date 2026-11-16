import { desc, eq, sql } from "drizzle-orm"
import { noteDatabase } from "@/db/client"
import { screenNotes } from "@/db/schema"

export type StoredNote = {
  id: string
  createdAt: string
  author: string
  comment: string
  path: string
  title: string | null
  zohoSyncedAt: string | null
  hasScreen: boolean
}

export type NoteConnection = { connected: true } | { connected: false; reason: "missing" | "unreachable" }

function stamp(value: Date | null) {
  return value ? value.toISOString() : null
}

function flagged(value: unknown) {
  return value === true || value === "t"
}

export async function listNotes(): Promise<NoteConnection & { notes: StoredNote[] }> {
  const status = await noteDatabase()
  if (!status.connected) return { ...status, notes: [] }
  try {
    const rows = await status.db
      .select({
        id: screenNotes.id,
        createdAt: screenNotes.createdAt,
        author: screenNotes.author,
        comment: screenNotes.comment,
        path: screenNotes.path,
        title: screenNotes.title,
        zohoSyncedAt: screenNotes.zohoSyncedAt,
        hasScreen: sql<boolean>`${screenNotes.screen} is not null`.as("has_screen"),
      })
      .from(screenNotes)
      .orderBy(desc(screenNotes.createdAt))
    return {
      connected: true,
      notes: rows.map((row) => ({
        id: row.id,
        createdAt: stamp(row.createdAt) ?? new Date(0).toISOString(),
        author: row.author,
        comment: row.comment,
        path: row.path,
        title: row.title,
        zohoSyncedAt: stamp(row.zohoSyncedAt),
        hasScreen: flagged(row.hasScreen),
      })),
    }
  } catch {
    return { connected: false, reason: "unreachable", notes: [] }
  }
}

export async function insertNote(input: {
  author: string
  comment: string
  path: string
  title: string | null
  image: Buffer
  screen: Buffer
}) {
  const status = await noteDatabase()
  if (!status.connected) return status
  try {
    const [row] = await status.db
      .insert(screenNotes)
      .values({
        author: input.author,
        comment: input.comment,
        path: input.path,
        title: input.title,
        image: input.image,
        imageType: "image/png",
        screen: input.screen,
        screenType: "image/jpeg",
      })
      .returning({ id: screenNotes.id, createdAt: screenNotes.createdAt })
    if (!row) return { connected: false as const, reason: "unreachable" as const }
    return { connected: true as const, id: row.id, createdAt: row.createdAt }
  } catch {
    return { connected: false as const, reason: "unreachable" as const }
  }
}

export async function markNoteSynced(id: string) {
  const status = await noteDatabase()
  if (!status.connected) return
  await status.db.update(screenNotes).set({ zohoSyncedAt: new Date() }).where(eq(screenNotes.id, id))
}

export async function readNoteImage(id: string, kind: "snippet" | "screen" = "snippet") {
  const status = await noteDatabase()
  if (!status.connected) return status
  const imageColumn = kind === "screen" ? screenNotes.screen : screenNotes.image
  const typeColumn = kind === "screen" ? screenNotes.screenType : screenNotes.imageType
  try {
    const [row] = await status.db
      .select({ image: imageColumn, imageType: typeColumn })
      .from(screenNotes)
      .where(eq(screenNotes.id, id))
      .limit(1)
    if (!row) return { connected: true as const, image: null }
    return { connected: true as const, image: row.image, imageType: row.imageType }
  } catch {
    return { connected: false as const, reason: "unreachable" as const }
  }
}

export async function deleteNote(id: string) {
  const status = await noteDatabase()
  if (!status.connected) return status
  try {
    const rows = await status.db.delete(screenNotes).where(eq(screenNotes.id, id)).returning({ id: screenNotes.id })
    return { connected: true as const, deleted: rows.length > 0 }
  } catch {
    return { connected: false as const, reason: "unreachable" as const }
  }
}
