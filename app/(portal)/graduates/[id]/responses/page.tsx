import { notFound } from "next/navigation"
import { GraduateResponses } from "@/components/rise/graduates/responses"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <GraduateResponses graduate={graduate} />
}
