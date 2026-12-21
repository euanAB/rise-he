import { notFound } from "next/navigation"
import { ReportChrome } from "@/components/rise/campaigns/report-chrome"
import { campaignById, sendCampaignById } from "@/lib/demo/data"

export default async function ReportLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const id = (await params).id
  const campaign = campaignById(id)
  if (!campaign && sendCampaignById(id)) return null
  if (!campaign) notFound()
  return <ReportChrome campaign={campaign}>{children}</ReportChrome>
}
