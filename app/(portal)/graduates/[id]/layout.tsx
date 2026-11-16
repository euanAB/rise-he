import { notFound } from "next/navigation"
import { GraduateChrome } from "@/components/rise/graduates/chrome"
import { graduateById } from "@/lib/demo/data"

export default async function GraduateLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const graduate = graduateById(id)
  if (!graduate) notFound()
  return <GraduateChrome graduate={graduate}>{children}</GraduateChrome>
}
