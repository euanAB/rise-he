import { notFound } from "next/navigation"
import { GraduateProgress } from "@/components/rise/graduates/progress"
import { graduateById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const graduate = graduateById((await params).id)
  if (!graduate) notFound()
  return <GraduateProgress graduate={graduate} />
}
