import { notFound } from "next/navigation"
import { ReportSummary } from "@/components/rise/campaigns/summary"
import { campaignById, sendCampaignById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id
  const campaign = campaignById(id)
  if (!campaign && sendCampaignById(id)) return null
  if (!campaign) notFound()
  return <ReportSummary campaign={campaign} />
}
