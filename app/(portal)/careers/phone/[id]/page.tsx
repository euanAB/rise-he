import { notFound } from "next/navigation"
import { PhoneScreen } from "@/components/rise/careers/phone"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <PhoneScreen graduate={graduate} />
}
