import { notFound } from "next/navigation"
import { PortalSection } from "@/components/rise/portal-section"
import { resolveSection } from "@/lib/navigation"

export function SectionRoute({
  base,
  section,
}: {
  base: string
  section?: string[]
}) {
  const match = resolveSection(base, section)
  if (!match) notFound()
  return <PortalSection title={match.title} description={match.description} />
}
