import { notFound } from "next/navigation"
import { BuilderChrome } from "@/components/rise/campaigns/builder-chrome"
import { campaignForBuilder } from "@/lib/demo/data"

export default async function BuilderLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const campaign = campaignForBuilder((await params).id)
  if (!campaign) notFound()
  return <BuilderChrome campaign={campaign}>{children}</BuilderChrome>
}
