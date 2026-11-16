import { notFound } from "next/navigation"
import { ReportChrome } from "@/components/rise/campaigns/report-chrome"
import { campaignById } from "@/lib/demo/data"

export default async function ReportLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const campaign = campaignById((await params).id)
  if (!campaign) notFound()
  return <ReportChrome campaign={campaign}>{children}</ReportChrome>
}
