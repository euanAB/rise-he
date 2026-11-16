import { z } from "zod"
import { decodeNoteImage } from "@/lib/screen-notes/image"
import { originFrom } from "@/lib/screen-notes/origin"
import { deleteNote, insertNote, listNotes, markNoteSynced } from "@/lib/screen-notes/store"
import { pushZohoNote } from "@/lib/screen-notes/zoho"

const noteInput = z.object({
  comment: z.string().trim().min(1).max(2000),
  path: z.string().trim().min(1).max(2000),
  title: z.string().trim().max(200).optional(),
  image: z.string().min(1),
  screen: z.string().min(1),
})

export async function GET() {
  const result = await listNotes()
  return Response.json(result)
}

export async function POST(request: Request) {
  const payload = noteInput.safeParse(await request.json().catch(() => null))
  if (!payload.success) {
    return Response.json({ error: "Enter the feedback, and include both pictures." }, { status: 400 })
  }
  const image = decodeNoteImage(payload.data.image)
  const screen = decodeNoteImage(payload.data.screen)
  if (!image || !screen) {
    return Response.json({ error: "A picture is missing or larger than 2MB." }, { status: 400 })
  }
  const saved = await insertNote({
    author: "",
    comment: payload.data.comment,
    path: payload.data.path,
    title: payload.data.title || null,
    image,
    screen,
  })
  if (!saved.connected) return Response.json(saved, { status: 503 })

  const imageUrl = `${originFrom(request)}/api/screen-notes/${saved.id}/image`
  let zoho: "synced" | "skipped" = "skipped"
  let zohoReason = "Zoho Analytics is not connected."
  try {
    const pushed = await pushZohoNote({
      id: saved.id,
      createdAt: saved.createdAt,
      author: "",
      comment: payload.data.comment,
      path: payload.data.path,
      title: payload.data.title || null,
      imageUrl,
    })
    if (pushed.ok) {
      zoho = "synced"
      zohoReason = ""
      await markNoteSynced(saved.id)
    } else {
      zohoReason = pushed.reason
    }
  } catch {
    zohoReason = "Zoho Analytics did not store this note."
  }

  return Response.json({ id: saved.id, zoho, zohoReason })
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? ""
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Response.json({ error: "Unknown note." }, { status: 400 })
  const result = await deleteNote(id)
  if (!result.connected) return Response.json(result, { status: 503 })
  if (!result.deleted) return Response.json({ error: "Unknown note." }, { status: 404 })
  return Response.json({ deleted: true })
}
