/**
 * Works out the Student Hub preview link to show the admin, so it opens on other devices.
 * On a live domain it is that domain. In development on localhost, phones cannot reach
 * "localhost", so it swaps in this computer's address on the local network.
 */

export const HUB_PREVIEW_PATH = "/preview/student-hub"

/** live: a real domain. lan: this computer on the local network (dev). local: localhost only. */
export type ShareMode = "live" | "lan" | "local"
export type PreviewShare = { url: string; mode: ShareMode }

type NetInfo = { address: string; family: string | number; internal: boolean }

const VIRTUAL = /(vethernet|virtualbox|vmware|hyper-v|wsl|docker|vbox|utun|tailscale|zerotier|bridge|vnic|loopback)/i
const PHYSICAL = /(wi-?fi|wlan|wireless|ethernet|^en\d|^eth\d)/i
const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]", "0.0.0.0"])

const privateRank = (ip: string) =>
  /^192\.168\./.test(ip) ? 3 : /^10\./.test(ip) ? 2 : /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ? 1 : 0

/** Picks the address a phone on the same Wi-Fi is most likely to reach. */
export function pickLanAddress(interfaces: Record<string, NetInfo[] | undefined>): string | null {
  let best: { address: string; score: number } | null = null
  for (const [name, list] of Object.entries(interfaces)) {
    for (const info of list ?? []) {
      const ipv4 = info.family === "IPv4" || info.family === 4
      const rank = privateRank(info.address)
      if (!ipv4 || info.internal || rank === 0) continue
      const score = rank + (PHYSICAL.test(name) ? 2 : 0) - (VIRTUAL.test(name) ? 5 : 0)
      if (!best || score > best.score) best = { address: info.address, score }
    }
  }
  return best && best.score > 0 ? best.address : null
}

export function splitHost(host: string): { hostname: string; port: string } {
  const m = /^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/.exec(host.trim())
  return m ? { hostname: m[1].toLowerCase(), port: m[2] ?? "" } : { hostname: host.toLowerCase(), port: "" }
}

export function previewShare(opts: { host: string; proto?: string | null; dev: boolean; lan: string | null }): PreviewShare {
  const { hostname, port } = splitHost(opts.host)
  const proto = opts.proto?.split(",")[0].trim() || (opts.dev ? "http" : "https")
  const loopback = LOOPBACK.has(hostname) || hostname.endsWith(".localhost")
  if (opts.dev && loopback && opts.lan) {
    return { url: `http://${opts.lan}${port ? `:${port}` : ""}${HUB_PREVIEW_PATH}`, mode: "lan" }
  }
  const url = `${proto}://${opts.host.trim()}${HUB_PREVIEW_PATH}`
  if (loopback) return { url, mode: "local" }
  return { url, mode: opts.dev && privateRank(hostname) > 0 ? "lan" : "live" }
}
