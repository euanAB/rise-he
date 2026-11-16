import { notFound } from "next/navigation"
import { MetricDetailScreen } from "@/components/rise/analytics/metrics"
import { metricById } from "@/lib/demo/data"
import { resolveMetricId } from "@/lib/navigation"

export default async function MetricPage({ params }: { params: Promise<{ metric: string }> }) {
  const { metric } = await params
  if (!resolveMetricId(metric) || !metricById(metric)) notFound()
  return <MetricDetailScreen metricId={metric} />
}
