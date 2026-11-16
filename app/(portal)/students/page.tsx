import { ProfilesScreen } from "@/components/rise/students/profiles"

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  return <ProfilesScreen initialQuery={q ?? ""} />
}
