import { DashboardsScreen } from "@/components/rise/analytics/dashboards"
import { engagementByKey } from "@/lib/demo/data"

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ campaign?: string; state?: string }> }) {
  const { campaign, state } = await searchParams
  const selected = campaign && campaign !== "all" ? campaign : "all"
  return <DashboardsScreen campaign={selected} state={engagementByKey(state)} />
}
