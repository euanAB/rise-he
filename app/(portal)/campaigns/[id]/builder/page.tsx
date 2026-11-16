import { notFound } from "next/navigation"
import { BuilderGuide } from "@/components/rise/campaigns/guide"
import { campaignForBuilder } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const campaign = campaignForBuilder((await params).id)
  if (!campaign) notFound()
  return <BuilderGuide campaign={campaign} />
}
