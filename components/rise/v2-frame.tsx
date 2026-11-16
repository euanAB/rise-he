"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

type NavMessage = {
  type: "rise-nav"
  route: string
  tabs?: Record<string, string>
  grad?: string
  campaign?: string
  q?: string
}

const SECTION_TABS: Record<string, { route: string; key: string; slugs: Record<string, string> }> = {
  analytics: {
    route: "analytics",
    key: "analytics",
    slugs: { "": "dash", metrics: "metrics", benchmarks: "bench", deliverability: "deliver", custom: "custom" },
  },
  students: {
    route: "students",
    key: "students",
    slugs: { "": "profiles", cohorts: "cohorts", upload: "upload", linking: "linking", live: "live" },
  },
  careers: {
    route: "careers",
    key: "careers",
    slugs: { "": "overview", caseload: "caseload", phone: "phone", outreach: "outreach", flow: "flow", team: "team" },
  },
  settings: {
    route: "setup",
    key: "setup",
    slugs: {
      "": "institution",
      institution: "institution",
      users: "users",
      cohorts: "cohorts",
      branding: "branding",
      security: "sso",
      data: "gdpr",
      audit: "audit",
    },
  },
  billing: {
    route: "billing",
    key: "billing",
    slugs: { "": "overview", overview: "overview", invoices: "invoices", preferences: "prefs" },
  },
}

function decode(pathname: string): Omit<NavMessage, "type" | "q"> {
  const parts = pathname.split("/").filter(Boolean)
  if (parts.length === 0) return { route: "home" }
  if (parts[0] === "graduates" && parts[1]) return { route: "graduate", grad: parts[1] }
  if (parts[0] === "campaigns" && parts[1] && parts[2] === "builder") return { route: "builder", campaign: parts[1] }
  if (parts[0] === "campaigns" && parts[1] && parts[2] === "report") return { route: "campaign-report", campaign: parts[1] }
  if (parts[0] === "campaigns") return { route: "campaigns" }
  const section = SECTION_TABS[parts[0]]
  if (section) {
    const slug = parts[1] ?? ""
    const tab = section.slugs[slug]
    return { route: section.route, tabs: tab ? { [section.key]: tab } : undefined }
  }
  const direct: Record<string, string> = {
    "traffic-lights": "traffic-lights",
    goals: "goals",
    inbox: "inbox",
    "hosted-page": "hosted-page",
    notifications: "notifications",
    support: "support",
    account: "account",
  }
  return { route: direct[parts[0]] ?? "home" }
}

export function V2Frame() {
  const pathname = usePathname()
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [initialRoute] = useState(() => decode(pathname).route)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const send = () => {
      const win = frame.contentWindow
      if (!win) return
      const q = new URLSearchParams(window.location.search).get("q") ?? ""
      const message: NavMessage = { type: "rise-nav", ...decode(window.location.pathname), q }
      win.postMessage(message, window.location.origin)
    }
    frame.addEventListener("load", send)
    send()
    return () => frame.removeEventListener("load", send)
  }, [pathname])

  return (
    <iframe
      ref={frameRef}
      title="RISE HE"
      src={`/design/portal-v2#${initialRoute}`}
      className="fixed inset-0 z-10 h-dvh w-dvw border-0 bg-white"
    />
  )
}
