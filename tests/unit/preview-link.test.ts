import { describe, expect, it } from "vitest"
import { pickLanAddress, previewShare } from "@/lib/preview-link"

const nic = (address: string, internal = false) => ({ address, family: "IPv4", internal })

describe("pickLanAddress", () => {
  it("prefers the Wi-Fi address over virtual adapters", () => {
    expect(
      pickLanAddress({
        "vEthernet (WSL)": [nic("172.24.16.1")],
        "VirtualBox Host-Only Network": [nic("192.168.56.1")],
        "Wi-Fi": [{ address: "fe80::1", family: "IPv6", internal: false }, nic("192.168.1.24")],
        "Loopback Pseudo-Interface 1": [nic("127.0.0.1", true)],
      }),
    ).toBe("192.168.1.24")
  })

  it("ignores public, link-local and loopback addresses", () => {
    expect(pickLanAddress({ Ethernet: [nic("81.2.69.160"), nic("169.254.10.2")], lo: [nic("127.0.0.1", true)] })).toBeNull()
  })
})

describe("previewShare", () => {
  it("swaps localhost for the network address in development", () => {
    expect(previewShare({ host: "localhost:3000", dev: true, lan: "192.168.1.24" })).toEqual({
      url: "http://192.168.1.24:3000/preview/student-hub",
      mode: "lan",
    })
  })

  it("keeps localhost when no network address is found", () => {
    expect(previewShare({ host: "localhost:3000", dev: true, lan: null })).toEqual({ url: "http://localhost:3000/preview/student-hub", mode: "local" })
  })

  it("uses the live domain and forwarded protocol in production", () => {
    expect(previewShare({ host: "bucks.risehe.example", proto: "https", dev: false, lan: null })).toEqual({
      url: "https://bucks.risehe.example/preview/student-hub",
      mode: "live",
    })
  })

  it("treats a private address opened directly in development as the local network", () => {
    expect(previewShare({ host: "10.0.0.7:3000", dev: true, lan: "10.0.0.7" }).mode).toBe("lan")
  })
})
