export function originFrom(request: Request) {
  const forwardedHost = request.headers.get("x-forwarded-host")
  const forwardedProto = request.headers.get("x-forwarded-proto")
  if (forwardedHost) {
    const host = forwardedHost.split(",")[0]?.trim()
    const proto = forwardedProto?.split(",")[0]?.trim() || "https"
    if (host) return `${proto}://${host}`
  }
  return new URL(request.url).origin
}
