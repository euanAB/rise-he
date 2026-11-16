import { notFound } from "next/navigation"
import { InboxScreen } from "@/components/rise/inbox/screen"
import { threadById } from "@/lib/demo/data"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const thread = threadById((await params).id)
  if (!thread) notFound()
  return <InboxScreen threadId={thread.id} />
}
