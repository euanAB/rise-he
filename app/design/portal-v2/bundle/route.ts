import { readFile } from "node:fs/promises"
import path from "node:path"
import { preparePortal } from "@/lib/portal-v2/prepare"

export const dynamic = "force-dynamic"

export async function GET() {
  const file = path.join(process.cwd(), "docs", "design", "portal-v2.html")
  const html = await readFile(file, "utf8")
  return Response.json(preparePortal(html), {
    headers: { "cache-control": "no-store" },
  })
}
