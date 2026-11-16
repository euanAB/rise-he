import { notFound } from "next/navigation"
import { GraduateMessages } from "@/components/rise/graduates/messages"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <GraduateMessages graduate={graduate} />
}
