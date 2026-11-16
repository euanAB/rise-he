import { notFound } from "next/navigation"
import { ReportSummary } from "@/components/rise/campaigns/summary"
import { campaignById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const campaign = campaignById((await params).id)
  if (!campaign) notFound()
  return <ReportSummary campaign={campaign} />
}
