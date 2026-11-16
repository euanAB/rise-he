import { DashboardsScreen } from "@/components/rise/analytics/dashboards"

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ campaign?: string }> }) {
  const { campaign } = await searchParams
  const selected = campaign && campaign !== "all" ? campaign : "all"
  return <DashboardsScreen campaign={selected} />
}
