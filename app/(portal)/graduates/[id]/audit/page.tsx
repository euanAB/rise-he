import { notFound } from "next/navigation"
import { GraduateAudit } from "@/components/rise/graduates/audit"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <GraduateAudit graduate={graduate} />
}
