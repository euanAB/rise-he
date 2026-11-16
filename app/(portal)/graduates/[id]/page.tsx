import { notFound } from "next/navigation"
import { GraduateDetails } from "@/components/rise/graduates/details"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <GraduateDetails graduate={graduate} />
}
