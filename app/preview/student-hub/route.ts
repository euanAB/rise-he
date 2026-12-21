import { readFile } from "node:fs/promises"
import path from "node:path"

export const dynamic = "force-dynamic"

/*
 * The Student Hub preview, served from the design file so there is one copy.
 * It shows example data only and stores answers in the visitor's own browser, so it needs no sign-in.
 * Only this portal may show it in a frame, and search engines are asked not to index it.
 */
export async function GET() {
  const file = path.join(process.cwd(), "docs", "design", "student-hub.html")
  const html = await readFile(file, "utf8")
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "no-referrer",
      "content-security-policy": "frame-ancestors 'self'",
    },
  })
}
