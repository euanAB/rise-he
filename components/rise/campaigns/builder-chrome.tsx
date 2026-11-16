"use client"

import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ConfirmNothing, StatusPill, Workspace, demoToast } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { RouteTabs } from "@/components/rise/route-tabs"
import { BUILDER_STEPS, builderHref } from "@/lib/navigation"
import { fmt, type Campaign } from "@/lib/demo/data"

export function BuilderChrome({ campaign, children }: { campaign: Campaign; children: React.ReactNode }) {
  const pathname = usePathname()
  const tabs = BUILDER_STEPS.map((step) => ({ href: builderHref(campaign.id, step.slug), label: step.label }))
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Campaigns", href: "/campaigns" }, { label: campaign.name }]}
        title={campaign.name}
        subtitle={`${campaign.status} · ${fmt(campaign.audience)} graduates · saving a draft does not send`}
        meta={<StatusPill status={campaign.status} />}
        secondaryActions={<Button variant="outline" onClick={() => demoToast("Summary copied as a draft. Nothing was published.")}>Summarise</Button>}
        primaryAction={<ConfirmNothing label="Submit for approval" title="Submit this version for approval?" detail="Approval is a person. It does not send the campaign." confirm="Submit" />}
      />
      <Workspace>
        <RouteTabs tabs={tabs} current={pathname} label="Builder" />
        {children}
      </Workspace>
    </div>
  )
}
