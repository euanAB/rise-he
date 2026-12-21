"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { BadgeCheck, CalendarClock, Eye, ListChecks, Target, Users, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Banner, Field, controlClass, demoToast } from "@/components/rise/bits"
import { useCampaignDraft } from "@/components/rise/campaigns/builder-chrome"
import { builderHref } from "@/lib/navigation"
import { LIST_ALLOWANCE, LISTS, fmt, uniqueListCount, type Campaign } from "@/lib/demo/data"
import { cn } from "@/lib/utils"

const RING = 2 * Math.PI * 30

function ProgressRing({ done }: { done: number }) {
  const offset = RING * (1 - done / 6)
  return (
    <div className="relative size-[72px] shrink-0" role="img" aria-label={`${done} of 6 steps done`}>
      <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden>
        <circle cx="36" cy="36" r="30" fill="none" className="stroke-muted" strokeWidth="6" />
        <circle
          cx="36"
          cy="36"
          r="30"
          fill="none"
          className={cn(
            "stroke-brand-teal transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none",
          )}
          strokeWidth="6"
          strokeLinecap={done === 0 ? "butt" : "round"}
          strokeDasharray={RING}
          strokeDashoffset={offset}
          transform="rotate(-90 36 36)"
        />
      </svg>
      <b className="absolute inset-0 flex items-center justify-center font-mono text-sm">{done}/6</b>
    </div>
  )
}

function allowanceCopy(ids: string[]) {
  const n = uniqueListCount(ids)
  if (!ids.length) return `Choose one list, or several. A person on two lists counts once. The example plan allows ${fmt(LIST_ALLOWANCE)} graduates. Nothing is sent.`
  if (n > LIST_ALLOWANCE) return `${fmt(n)} unique graduates. The example plan allows ${fmt(LIST_ALLOWANCE)}. Remove a list. Nothing is sent.`
  return `${fmt(n)} unique graduates. The example plan allows ${fmt(LIST_ALLOWANCE)}. Nothing is sent.`
}

export function BuilderGuide({ campaign }: { campaign: Campaign }) {
  const patchDraft = useCampaignDraft()
  const blank = campaign.id === "draft-new"
  const [saved, setSaved] = useState<{ campaignName: string; ids: string[]; members: number; cohort: string } | null>(null)
  const [open, setOpen] = useState(false)
  const [draftName, setDraftName] = useState(blank ? "" : campaign.name)
  const [listIds, setListIds] = useState<string[]>([])

  const nameDone = !blank || saved !== null
  const named = saved ?? (nameDone ? { campaignName: campaign.name, ids: [], members: campaign.audience, cohort: campaign.cohort } : null)
  const count = uniqueListCount(listIds)
  const over = count > LIST_ALLOWANCE

  const steps: {
    key: string
    title: string
    decision: string
    icon: LucideIcon
    slug: string
    done: boolean
    detail: string
    name?: boolean
  }[] = [
    {
      key: "name",
      title: "Name and audience",
      decision: "Who this is for",
      icon: Users,
      slug: "",
      done: nameDone,
      name: true,
      detail: named ? `${named.campaignName} · ${fmt(named.members)} graduates` : "Not chosen yet",
    },
    {
      key: "goals",
      title: "Goals",
      decision: "What good looks like",
      icon: Target,
      slug: "goals",
      done: !blank,
      detail: blank ? "Not linked yet" : "4 objectives linked",
    },
    {
      key: "questions",
      title: "Questions",
      decision: "What we ask",
      icon: ListChecks,
      slug: "flow",
      done: !blank,
      detail: blank ? "Not chosen yet" : "2026 HE V2 · 46 in the catalogue, about 16 asked",
    },
    {
      key: "timing",
      title: "Channels and timing",
      decision: "How and when we reach them",
      icon: CalendarClock,
      slug: "schedule",
      done: !blank && campaign.audience > 0,
      detail: !blank && campaign.audience > 0 ? "WhatsApp, then email · timed from the Jisc window" : "Not set yet",
    },
    {
      key: "test",
      title: "Test it",
      decision: "See it as a graduate",
      icon: Eye,
      slug: "preview",
      done: false,
      detail: "Preview as different graduates",
    },
    {
      key: "review",
      title: "Review and publish",
      decision: "A person approves",
      icon: BadgeCheck,
      slug: "review",
      done: false,
      detail: blank ? "Not reviewed yet" : "Score 84 / 100 · 3 items to improve",
    },
  ]

  const doneCount = steps.filter((step) => step.done).length
  const nextIndex = steps.findIndex((step) => !step.done)
  const chosenNames = useMemo(() => LISTS.filter((list) => listIds.includes(list.id)).map((list) => list.name).join(", "), [listIds])

  function openName() {
    setDraftName(saved?.campaignName ?? (blank ? "" : campaign.name))
    setListIds(saved?.ids ?? [])
    setOpen(true)
  }

  function toggleList(id: string) {
    setListIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  function saveName(event: React.FormEvent) {
    event.preventDefault()
    const campaignName = draftName.trim()
    if (!campaignName || !listIds.length || over) return
    const next = { campaignName, ids: listIds, members: count, cohort: chosenNames }
    setSaved(next)
    setOpen(false)
    patchDraft({ name: campaignName, audience: count, cohort: chosenNames })
    demoToast("Draft saved. Nothing was sent.")
  }

  return (
    <div className="grid gap-4">
      <section className="grid gap-4 rounded-xl border bg-gradient-to-b from-muted/50 to-card p-5" aria-labelledby="guide-title">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Getting started</p>
            <h2 id="guide-title" className="mt-0.5 text-xl font-semibold tracking-tight">Build your Flow Survey in 6 steps</h2>
            <p className="mt-1 text-sm text-muted-foreground">Every step moves graduates towards the end goal: Jisc survey ready.</p>
          </div>
          <ProgressRing done={doneCount} />
        </div>
        <ol className="grid gap-2">
          {steps.map((step, index) => {
            const Icon = step.icon
            const current = index === nextIndex
            const editing = Boolean(step.name && open)
            return (
              <li
                key={step.key}
                className={cn(
                  "relative flex items-start gap-3 rounded-lg border bg-card p-3 transition-colors duration-300 motion-reduce:transition-none",
                  step.done && "bg-muted/40",
                  current && "border-primary/50 shadow-[0_0_0_3px] shadow-primary/10",
                )}
                aria-current={current ? "step" : undefined}
              >
                {index < steps.length - 1 ? (
                  <span className="absolute top-[52px] -bottom-5 left-8 w-px -translate-x-1/2 bg-border" aria-hidden />
                ) : null}
                <span
                  className={cn(
                    "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-card",
                    step.done && "border-success/40 text-success",
                    current && "border-primary bg-primary text-primary-foreground",
                    !step.done && !current && "text-muted-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="font-medium leading-5">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.decision}</p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                  {step.name ? (
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                        editing ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className={cn("overflow-hidden", !editing && "invisible")} inert={editing ? undefined : true}>
                        <form className="grid gap-3 pt-3" onSubmit={saveName}>
                          <Field label="Flow Survey name">
                            <input
                              className={controlClass}
                              value={draftName}
                              onChange={(event) => setDraftName(event.target.value)}
                              placeholder="Name this campaign"
                              required
                              aria-required
                            />
                          </Field>
                          <fieldset className="grid gap-2">
                            <legend className="text-xs font-medium">Who it&apos;s for</legend>
                            {LISTS.map((list) => (
                              <label key={list.id} className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={listIds.includes(list.id)} onChange={() => toggleList(list.id)} />
                                <span>{list.name} · {fmt(list.members)}</span>
                              </label>
                            ))}
                            <p className={cn("text-xs", over ? "text-destructive" : "text-muted-foreground")}>{allowanceCopy(listIds)}</p>
                          </fieldset>
                          <div className="flex gap-2">
                            <Button type="submit" size="sm" disabled={!draftName.trim() || !listIds.length || over}>Save</Button>
                            <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                          </div>
                          <p className="text-xs text-muted-foreground">Saving a draft does not send.</p>
                        </form>
                      </div>
                    </div>
                  ) : null}
                </div>
                {editing ? null : step.name ? (
                  <Button size="sm" className="shrink-0 self-center" variant={current ? "default" : "ghost"} onClick={openName}>
                    {step.done ? "Edit" : "Start"}
                  </Button>
                ) : (
                  <Button asChild size="sm" className="shrink-0 self-center" variant={current ? "default" : step.done ? "ghost" : "outline"}>
                    <Link href={builderHref(campaign.id, step.slug)}>{step.done ? "Edit" : "Start"}</Link>
                  </Button>
                )}
              </li>
            )
          })}
        </ol>
      </section>
      <Banner>
        <strong>Tip.</strong> Ask RISE to draft the whole campaign from your cohort dates, then edit what it made. Nothing goes live until it passes review and a person approves it.
      </Banner>
    </div>
  )
}
