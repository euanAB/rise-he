"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Panel, RagBadge } from "@/components/rise/bits"
import { CAMPAIGNS, COHORTS, LIST_ALLOWANCE, LISTS, OBJECTIVES, fmt } from "@/lib/demo/data"
import { cn } from "@/lib/utils"
import { useCampaignDraft } from "@/components/rise/campaigns/builder-chrome"

const STORED = 1800

type Choice = { id: string; name: string; kind: string; n: number }

function audienceChoices(campaignId: string) {
  const campaign = CAMPAIGNS.find((item) => item.id === campaignId)
  const lists: Choice[] = LISTS.map((list) => ({
    id: list.id,
    name: list.name,
    kind: list.kind === "Cohort" ? "Cohort" : "List",
    n: list.members,
  }))
  const cohorts: Choice[] = COHORTS
    .filter((cohort) => !lists.some((list) => list.name === cohort.name))
    .map((cohort) => ({
      id: `cohort:${cohort.name}`,
      name: cohort.name,
      kind: "Cohort",
      n: Number(String(cohort.n).replace(/,/g, "")) || 0,
    }))
  const choices = [...cohorts, ...lists]
  const norm = (value: string) => value.replace(/\s+UG\s+/i, " ").replace(/\s+/g, " ").trim()
  const named = choices.find((choice) => campaign && (choice.name === campaign.cohort || choice.name.startsWith(campaign.cohort) || norm(choice.name) === norm(campaign.cohort)))
  if (campaign && !named && campaign.cohort) {
    choices.unshift({ id: `camp:${campaign.id}`, name: campaign.cohort, kind: "Cohort", n: campaign.audience })
  }
  const pick = named?.id ?? (campaign && campaign.audience !== STORED ? `camp:${campaign.id}` : "")
  const mode: "all" | "pick" = campaign && campaign.audience === STORED && !named ? "all" : "pick"
  const cap = mode === "all" ? STORED : choices.find((choice) => choice.id === pick)?.n ?? 0
  return {
    choices,
    mode,
    pick,
    done: "60",
    ready: campaignId === "c25" ? "900" : cap ? String(Math.round(cap * 0.6)) : "",
  }
}

function numberError(kind: "done" | "ready", raw: string, cap: number, mode: string) {
  const text = raw.trim()
  if (kind === "done") {
    if (!text) return "Enter a completion target."
    if (!/^\d+$/.test(text)) return "Use a whole number, with no % sign."
    const n = Number(text)
    if (n < 1 || n > 100) return "Enter a whole number from 1 to 100."
    return ""
  }
  if (!text) return "Enter how many graduates should be Jisc ready."
  if (!/^\d+$/.test(text)) return "Use a whole number of graduates, with no words."
  const n = Number(text)
  if (n < 1) return "Enter at least 1."
  if (!cap) return mode === "pick" ? "Choose a list or cohort." : "Choose who this campaign reaches first."
  if (n > cap) return `That's more than the ${fmt(cap)} graduates this campaign reaches.`
  return ""
}

export function BuilderGoals() {
  const params = useParams<{ id: string }>()
  const campaignId = params.id
  const patch = useCampaignDraft()
  const [goals, setGoals] = useState<string[]>(["o1", "o2", "o3", "o6"])
  const [seen, setSeen] = useState(campaignId)
  const initial = audienceChoices(campaignId)
  const [mode, setMode] = useState<"all" | "pick">(initial.mode)
  const [pick, setPick] = useState(initial.pick)
  const [done, setDone] = useState(initial.done)
  const [ready, setReady] = useState(initial.ready)
  const [ambition, setAmbition] = useState("Every 2025 graduate who needs help hears from Careers before their Jisc survey.")
  const [touched, setTouched] = useState({ done: false, ready: false })
  if (seen !== campaignId) {
    const next = audienceChoices(campaignId)
    setSeen(campaignId)
    setMode(next.mode)
    setPick(next.pick)
    setDone(next.done)
    setReady(next.ready)
    setTouched({ done: false, ready: false })
  }
  const choices = audienceChoices(campaignId).choices
  const selected = choices.find((choice) => choice.id === pick)
  const cap = mode === "all" ? STORED : selected?.n ?? 0
  const doneMsg = touched.done ? numberError("done", done, cap, mode) : ""
  const readyMsg = touched.ready ? numberError("ready", ready, cap, mode) : ""
  const doneOk = !numberError("done", done, cap, mode)
  const readyOk = !numberError("ready", ready, cap, mode)
  const reading = doneOk && readyOk && cap
    ? `${Number(done)}% of ${fmt(cap)} is ${fmt(Math.round(cap * Number(done) / 100))} graduates. The Jisc ready target is ${fmt(Number(ready))}.`
    : cap
      ? `This campaign reaches ${fmt(cap)} graduates. Completion is a whole number from 1 to 100. Jisc ready is a whole number up to ${fmt(cap)}.`
      : "Choose all graduates, or one list or cohort. Then set the two targets."

  function choose(nextMode: "all" | "pick", nextPick = pick) {
    setMode(nextMode)
    setPick(nextPick)
    if (ready.trim()) setTouched((current) => ({ ...current, ready: true }))
    if (nextMode === "all") patch({ audience: STORED, cohort: "All graduates" })
    else {
      const choice = choices.find((item) => item.id === nextPick)
      if (choice) patch({ audience: choice.n, cohort: choice.name })
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Panel title="Who this campaign reaches" subtitle="All graduates, or one list or cohort. Choosing here does not send anything.">
        <div role="radiogroup" aria-label="Who this campaign reaches" className="flex flex-col gap-2">
          <button type="button" role="radio" aria-checked={mode === "all"} onClick={() => choose("all", "")} className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left", mode === "all" ? "border-primary bg-muted/40" : "hover:bg-muted/40")}>
            <span className={cn("mt-0.5 size-4 rounded border", mode === "all" ? "bg-primary" : "bg-card")} />
            <span className="text-sm">All graduates<span className="mt-0.5 block text-xs text-muted-foreground">{fmt(STORED)} stored for this university</span></span>
          </button>
          <button type="button" role="radio" aria-checked={mode === "pick"} onClick={() => choose("pick")} className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left", mode === "pick" ? "border-primary bg-muted/40" : "hover:bg-muted/40")}>
            <span className={cn("mt-0.5 size-4 rounded border", mode === "pick" ? "bg-primary" : "bg-card")} />
            <span className="text-sm">A list or cohort<span className="mt-0.5 block text-xs text-muted-foreground">Then choose one below</span></span>
          </button>
        </div>
        {mode === "pick" ? (
          <div role="radiogroup" aria-label="List or cohort" className="mt-3 flex flex-col gap-2">
            {choices.map((choice) => {
              const on = pick === choice.id
              return (
                <button key={choice.id} type="button" role="radio" aria-checked={on} onClick={() => choose("pick", choice.id)} className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left", on ? "border-primary bg-muted/40" : "hover:bg-muted/40")}>
                  <span className={cn("mt-0.5 size-4 rounded border", on ? "bg-primary" : "bg-card")} />
                  <span className="text-sm">{choice.name}<span className="mt-0.5 block text-xs text-muted-foreground">{choice.kind} · {fmt(choice.n)} graduates</span></span>
                </button>
              )
            })}
          </div>
        ) : null}
        <p className={`mt-3 text-xs ${cap > LIST_ALLOWANCE ? "text-destructive" : "text-muted-foreground"}`}>
          {cap
            ? cap > LIST_ALLOWANCE
              ? `${fmt(cap)} unique graduates. The example plan allows ${fmt(LIST_ALLOWANCE)}. This audience is over that example allowance.`
              : `${fmt(cap)} unique graduates. The example plan allows ${fmt(LIST_ALLOWANCE)}. Nothing is sent.`
            : `Choose who this campaign reaches. The example plan allows ${fmt(LIST_ALLOWANCE)} graduates. Nothing is sent.`}
        </p>
      </Panel>
      <Panel title="What this campaign is for" subtitle="The League table light and the final report measure against the ones you tick.">
        <ul className="space-y-2">
          {OBJECTIVES.map((objective) => {
            const on = goals.includes(objective.id)
            return (
              <li key={objective.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGoals((current) => on ? current.filter((item) => item !== objective.id) : [...current, objective.id])}
                  className="flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left hover:bg-muted/40"
                >
                  <span className={`size-4 rounded border ${on ? "bg-primary" : "bg-card"}`} />
                  <span className="flex-1 text-sm">{objective.name}<span className="mt-0.5 block text-xs text-muted-foreground">Now {objective.now} · target {objective.target}</span></span>
                  <RagBadge rag={objective.rag} />
                </button>
              </li>
            )
          })}
        </ul>
      </Panel>
      <Panel title="Success for this campaign" subtitle="Completion and Jisc ready are checked numbers. Ambition stays in your own words.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="text-xs font-medium">Completion target</span>
            <span className="flex max-w-[240px]">
              <input inputMode="numeric" autoComplete="off" spellCheck={false} value={done} aria-invalid={doneMsg ? true : undefined} aria-describedby="cg-done-help" onChange={(event) => { setTouched((current) => ({ ...current, done: true })); setDone(event.target.value) }} className="h-9 w-full rounded-l-md border border-input bg-card px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive" />
              <span className="grid place-items-center rounded-r-md border border-l-0 border-input bg-muted px-3 text-xs text-muted-foreground">%</span>
            </span>
            <span id="cg-done-help" className="text-xs text-muted-foreground">A whole number from 1 to 100.</span>
            {doneMsg ? <span className="text-xs font-medium text-destructive">{doneMsg}</span> : null}
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="text-xs font-medium">Jisc ready target</span>
            <span className="flex max-w-[280px]">
              <input inputMode="numeric" autoComplete="off" spellCheck={false} value={ready} aria-invalid={readyMsg ? true : undefined} aria-describedby="cg-ready-help" onChange={(event) => { setTouched((current) => ({ ...current, ready: true })); setReady(event.target.value) }} className="h-9 w-full rounded-l-md border border-input bg-card px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive" />
              <span className="grid place-items-center rounded-r-md border border-l-0 border-input bg-muted px-3 text-xs text-muted-foreground">graduates</span>
            </span>
            <span id="cg-ready-help" className="text-xs text-muted-foreground">{cap ? `A whole number, up to ${fmt(cap)}.` : "Choose who this campaign reaches first."}</span>
            {readyMsg ? <span className="text-xs font-medium text-destructive">{readyMsg}</span> : null}
          </label>
          <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
            <span className="text-xs font-medium">Ambition in your words</span>
            <textarea rows={2} value={ambition} onChange={(event) => setAmbition(event.target.value)} className="rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <span className="text-xs text-muted-foreground">In your own words. This one is not checked as a number.</span>
          </label>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{reading}</p>
      </Panel>
    </div>
  )
}
