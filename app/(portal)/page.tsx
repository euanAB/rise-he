import { HomeScreen } from "@/components/rise/home/screen"

export default async function HomePage({ searchParams }: { searchParams: Promise<{ campaign?: string }> }) {
  const { campaign } = await searchParams
  return <HomeScreen scope={campaign === "all" ? "all" : "c25"} />
}
