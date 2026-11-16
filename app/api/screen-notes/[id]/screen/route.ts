import { readNoteImage } from "@/lib/screen-notes/store"

type RouteContext = { params: Promise<{ id: string }> }

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Unknown note.", { status: 400 })
  const result = await readNoteImage(id, "screen")
  if (!result.connected) return new Response("The database is not connected.", { status: 503 })
  if (!result.image) return new Response("Unknown note.", { status: 404 })
  return new Response(new Uint8Array(result.image), {
    headers: {
      "content-type": result.imageType || "image/jpeg",
      "cache-control": "private, max-age=3600",
    },
  })
}
