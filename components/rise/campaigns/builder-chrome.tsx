"use client"

import { createContext, useContext, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { StatusPill, Workspace, demoToast } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { RouteTabs } from "@/components/rise/route-tabs"
import { BUILDER_STEPS, builderHref } from "@/lib/navigation"
import { fmt, type Campaign } from "@/lib/demo/data"

const EXAMPLE_RATES = { asOf: "9 Nov 2026", hosted: [0, 0.02], whatsapp: [0.04, 0.08], email: [0.005, 0.015], sms: [0.03, 0.06] } as const

function gbp(n: number) {
  return `£${n.toFixed(2)}`
}

function surveyCost(campaign: Campaign) {
  const n = campaign.audience || 0
  const ch = campaign.channel || ""
  let min = n * EXAMPLE_RATES.hosted[0]
  let max = n * EXAMPLE_RATES.hosted[1]
  if (/whatsapp/i.test(ch)) {
    min += n * EXAMPLE_RATES.whatsapp[0]
    max += n * EXAMPLE_RATES.whatsapp[1]
  }
  if (/e-?mail/i.test(ch)) {
    min += n * EXAMPLE_RATES.email[0]
    max += n * EXAMPLE_RATES.email[1]
  }
  if (/sms/i.test(ch)) {
    min += n * EXAMPLE_RATES.sms[0]
    max += n * EXAMPLE_RATES.sms[1]
  }
  return { min, max }
}

type DraftPatch = { name?: string; audience: number; cohort: string }

const DraftContext = createContext<(patch: DraftPatch) => void>(() => {})

export function useCampaignDraft() {
  return useContext(DraftContext)
}

export function BuilderChrome({ campaign, children }: { campaign: Campaign; children: React.ReactNode }) {
  const pathname = usePathname()
  const [live, setLive] = useState(campaign)
  const [seen, setSeen] = useState(campaign.id)
  if (seen !== campaign.id) {
    setSeen(campaign.id)
    setLive(campaign)
  }
  const tabs = BUILDER_STEPS.map((step) => ({ href: builderHref(campaign.id, step.slug), label: step.label }))
  return (
    <DraftContext.Provider value={(patch) => setLive((current) => ({ ...current, ...patch }))}>
      <div>
        <PageHeader
          breadcrumbs={[{ label: "Flow Survey", href: "/flows/surveys" }, { label: live.name }]}
          title={live.name}
          subtitle={`${live.status} · ${fmt(live.audience)} graduates · saving a draft does not send`}
          meta={
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={live.status} />
              <div className="rounded-md border bg-card px-2.5 py-1 text-right" title={`Example planning figures, ${EXAMPLE_RATES.asOf}`}>
                <p className="font-mono text-sm font-semibold">{gbp(surveyCost(live).min)}–{gbp(surveyCost(live).max)}</p>
                <p className="text-[11px] text-muted-foreground">Example cost · {fmt(live.audience)} graduates</p>
              </div>
            </div>
          }
          secondaryActions={<Button variant="outline" onClick={() => demoToast("Summary copied as a draft. Nothing was published.")}>Summarise</Button>}
          primaryAction={
            live.status === "Live" || live.status === "Completed" ? undefined
              : <Button asChild><Link href={builderHref(campaign.id, "review")}>Review and publish</Link></Button>
          }
        />
        <Workspace>
          <RouteTabs tabs={tabs} current={pathname} label="Builder" spread />
          {children}
        </Workspace>
      </div>
    </DraftContext.Provider>
  )
}
