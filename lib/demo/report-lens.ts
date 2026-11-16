import type { Rag } from "@/lib/demo/data"

export type GoalLens = "tef" | "uni" | "both"
export type SupportColour = "red" | "amber" | "green"
export type NextKind = "call" | "automatic" | "done" | "none"

export type LightSource = {
  rag: Rag
  uni: Rag
}

const LENSES: GoalLens[] = ["tef", "uni", "both"]
const SUPPORT: SupportColour[] = ["red", "amber", "green"]

export function parseLens(value: string | null | undefined): GoalLens {
  return LENSES.includes(value as GoalLens) ? (value as GoalLens) : "both"
}

export function parseSupport(value: string | null | undefined): SupportColour | "" {
  return SUPPORT.includes(value as SupportColour) ? (value as SupportColour) : ""
}

/** Lights the current goal cut is allowed to show. Both keeps the two grades apart. */
export function lensValues(graduate: LightSource, lens: GoalLens): Rag[] {
  if (lens === "tef") return [graduate.rag]
  if (lens === "uni") return [graduate.uni]
  return [graduate.rag, graduate.uni]
}

/** An empty support cut keeps unanswered graduates. A colour matches any light in the cut. */
export function matchesSupport(graduate: LightSource, lens: GoalLens, support: SupportColour | ""): boolean {
  if (!support) return true
  return lensValues(graduate, lens).some((light) => light === support)
}

export function needsSupport(graduate: LightSource & { completion: number }, lens: GoalLens): boolean {
  return graduate.completion === 100 && lensValues(graduate, lens).some((light) => light === "red" || light === "amber")
}

export function matchesSearch(graduate: { name: string; course: string; sid: string }, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return `${graduate.name} ${graduate.course} ${graduate.sid}`.toLowerCase().includes(needle)
}

/** Keep the shared report cut when moving between report tabs. */
export function withReportQuery(href: string, search: string) {
  const params = new URLSearchParams(search)
  const keep = new URLSearchParams()
  const lens = params.get("lens")
  const support = params.get("support")
  const q = params.get("q")
  if (lens && lens !== "both") keep.set("lens", lens)
  if (support) keep.set("support", support)
  if (q) keep.set("q", q)
  const next = keep.toString()
  return next ? `${href}?${next}` : href
}

export function nextKind(text: string): NextKind {
  const value = text.toLowerCase()
  if (value.startsWith("no messages")) return "none"
  if (value.startsWith("no action") || value.startsWith("nothing else")) return "done"
  if (value.includes("goes out") || value.includes("picks the survey") || value.includes("reminder")) return "automatic"
  return "call"
}

export function nextKindLabel(kind: NextKind) {
  if (kind === "automatic") return "Automatic"
  if (kind === "done") return "Done"
  if (kind === "none") return "None"
  return "Call"
}
