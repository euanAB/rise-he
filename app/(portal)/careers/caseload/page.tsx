import { CaseloadScreen } from "@/components/rise/careers/caseload"

const OWNERS = ["All", "Euan M", "Jas Patel", "Sinead Byrne", "Marcus Lee", "Unassigned"]

export default async function Page({ searchParams }: { searchParams: Promise<{ adviser?: string }> }) {
  const { adviser } = await searchParams
  const initial = adviser && OWNERS.includes(adviser) ? adviser : "All"
  return <CaseloadScreen key={initial} initialOwner={initial} />
}
