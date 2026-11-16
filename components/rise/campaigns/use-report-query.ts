"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { parseLens, parseSupport, type GoalLens, type SupportColour } from "@/lib/demo/report-lens"

export function useReportQuery() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const lens = parseLens(params.get("lens"))
  const support = parseSupport(params.get("support"))
  const q = params.get("q") ?? ""

  const setReportQuery = useCallback(
    (patch: { lens?: GoalLens; support?: SupportColour | ""; q?: string }) => {
      const next = new URLSearchParams(params.toString())
      if (patch.lens !== undefined) {
        if (patch.lens === "both") next.delete("lens")
        else next.set("lens", patch.lens)
      }
      if (patch.support !== undefined) {
        if (!patch.support) next.delete("support")
        else next.set("support", patch.support)
      }
      if (patch.q !== undefined) {
        if (!patch.q.trim()) next.delete("q")
        else next.set("q", patch.q)
      }
      const query = next.toString()
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
    },
    [params, pathname, router],
  )

  return { lens, support, q, search: params.toString(), setReportQuery }
}
