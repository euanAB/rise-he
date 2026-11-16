"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Workspace, demoToast } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { RouteTabs } from "@/components/rise/route-tabs"
import { REPORT_TABS, reportHref } from "@/lib/navigation"
import { fmt, type Campaign } from "@/lib/demo/data"

export function ReportChrome({ campaign, children }: { campaign: Campaign; children: React.ReactNode }) {
  const pathname = usePathname()
  const pct = campaign.audience ? ((campaign.completed / campaign.audience) * 100).toFixed(1) : "0.0"
  const tabs = REPORT_TABS.map((tab) => ({ href: reportHref(campaign.id, tab.slug), label: tab.label }))
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Campaigns", href: "/campaigns" }, { label: campaign.name }]}
        title="Campaign report"
        subtitle={`${campaign.name} · ${pct}% complete (${fmt(campaign.completed)} of ${fmt(campaign.audience)}) · example figures`}
        secondaryActions={
          <>
            <Button asChild variant="outline"><Link href={`/campaigns/${campaign.id}/builder`}>View flow</Link></Button>
            <Button variant="outline" onClick={() => demoToast("Report export queued with the methodology and as-of time")}>Export</Button>
          </>
        }
      />
      <Workspace>
        <RouteTabs tabs={tabs} current={pathname} label="Report" />
        {children}
      </Workspace>
    </div>
  )
}
