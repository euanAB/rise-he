"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Workspace, demoToast } from "@/components/rise/bits"
import { PageHeader } from "@/components/admin/page-header"
import { RouteTabs } from "@/components/rise/route-tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { REPORT_TABS, builderHref, reportHref } from "@/lib/navigation"
import { fmt, type Campaign } from "@/lib/demo/data"
import { withReportQuery, type GoalLens } from "@/lib/demo/report-lens"
import { useReportQuery } from "@/components/rise/campaigns/use-report-query"

export function ReportChrome({ campaign, children }: { campaign: Campaign; children: React.ReactNode }) {
  const pathname = usePathname()
  const { lens, search, setReportQuery } = useReportQuery()
  const pct = campaign.audience ? ((campaign.completed / campaign.audience) * 100).toFixed(1) : "0.0"
  const tabs = [
    ...REPORT_TABS.map((tab) => ({ href: withReportQuery(reportHref(campaign.id, tab.slug), search), label: tab.label })),
    { href: builderHref(campaign.id, "flow"), label: "Flow" },
  ]
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Flow Survey", href: "/flows/surveys" }, { label: campaign.name }]}
        title="Flow Survey report"
        subtitle={`${campaign.name} · ${pct}% complete (${fmt(campaign.completed)} of ${fmt(campaign.audience)}) · example figures`}
        secondaryActions={
          <>
            <Button asChild variant="outline"><Link href={builderHref(campaign.id, "flow")}>View flow</Link></Button>
            <Button variant="outline" onClick={() => demoToast("Report export queued with the methodology and as-of time")}>Export</Button>
          </>
        }
      />
      <Workspace>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <RouteTabs tabs={tabs} current={pathname} label="Report" />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-medium text-muted-foreground">Goals</span>
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={lens}
              aria-label="Filter by goals"
              onValueChange={(value) => {
                if (value === "tef" || value === "uni" || value === "both") setReportQuery({ lens: value as GoalLens })
              }}
            >
              <ToggleGroupItem value="tef">TEF goals</ToggleGroupItem>
              <ToggleGroupItem value="uni">League table goals</ToggleGroupItem>
              <ToggleGroupItem value="both">Both</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
        {children}
      </Workspace>
    </div>
  )
}
