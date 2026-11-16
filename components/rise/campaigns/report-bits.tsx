"use client"

import Link from "next/link"
import { RagBadge } from "@/components/rise/bits"
import type { Graduate, Rag } from "@/lib/demo/data"
import { lensValues, nextKind, nextKindLabel, type GoalLens } from "@/lib/demo/report-lens"
import { cn } from "@/lib/utils"

const ragWord: Record<Rag, string> = {
  red: "Red",
  amber: "Amber",
  green: "Green",
  none: "Not answered",
}

const kindClass = {
  call: "border-warning/40 bg-warning/20 text-warning-foreground",
  automatic: "border-info/30 bg-info/10 text-foreground",
  done: "border-success/30 bg-success/10 text-success",
  none: "border-border bg-muted text-muted-foreground",
}

export function LensLights({ graduate, lens }: { graduate: Pick<Graduate, "rag" | "uni">; lens: GoalLens }) {
  const lights = lensValues(graduate, lens)
  if (lens === "both") {
    return (
      <span className="inline-flex gap-1">
        <RagBadge rag={lights[0]} label={`TEF ${ragWord[lights[0]]}`} />
        <RagBadge rag={lights[1]} label={`League table ${ragWord[lights[1]]}`} />
      </span>
    )
  }
  const prefix = lens === "tef" ? "TEF" : "League table"
  return <RagBadge rag={lights[0]} label={`${prefix} ${ragWord[lights[0]]}`} />
}

export function AdviserLink({ name }: { name: string }) {
  if (!name || name === "—" || name === "-") return <span className="text-muted-foreground">No adviser</span>
  return (
    <Link href={`/careers/caseload?adviser=${encodeURIComponent(name)}`} className="font-medium text-primary hover:underline">
      {name}
    </Link>
  )
}

export function NextAction({ text }: { text: string }) {
  const kind = nextKind(text)
  const label = nextKindLabel(kind)
  const showLabel = !text.toLowerCase().startsWith(label.toLowerCase())
  return (
    <span className={cn("inline-flex max-w-72 items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs", kindClass[kind])}>
      {showLabel ? <span className="font-semibold">{label}</span> : null}
      <span className="truncate">{text}</span>
    </span>
  )
}
