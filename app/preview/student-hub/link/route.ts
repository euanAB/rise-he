import os from "node:os"
import { pickLanAddress, previewShare } from "@/lib/preview-link"
import { encodeQr, qrSvgPath } from "@/lib/qr"

export const dynamic = "force-dynamic"

/*
 * The link the Branded page offers for opening the Student Hub preview on another device, with its QR code.
 * In development on localhost it uses this computer's Wi-Fi address, because a phone cannot open "localhost".
 */
export async function GET(request: Request) {
  const dev = process.env.NODE_ENV === "development"
  const share = previewShare({
    host: request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "localhost:3000",
    proto: request.headers.get("x-forwarded-proto"),
    dev,
    lan: dev ? pickLanAddress(os.networkInterfaces()) : null,
  })
  const code = encodeQr(share.url)
  return Response.json(
    { ...share, qr: { size: code.size + 8, path: qrSvgPath(code) } },
    { headers: { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" } },
  )
}
