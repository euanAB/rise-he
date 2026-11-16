import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel } from "@/components/rise/bits"
import { THREADS, type Graduate } from "@/lib/demo/data"

export function GraduateMessages({ graduate }: { graduate: Graduate }) {
  const thread = THREADS.find((item) => item.graduateId === graduate.id)
  return (
    <Panel title="Messages" subtitle={thread ? `${thread.channel} · ${thread.window}` : "No one-to-one thread yet."}>
      {thread ? (
        <ul className="space-y-3">
          {thread.messages.map((message, index) => (
            <li key={index} className="text-sm">
              <span className="text-xs text-muted-foreground">{message.who} · {message.when}</span>
              <p>{message.text}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Automated reminders are not listed here. Replies land in the inbox.</p>
      )}
      <Button asChild className="mt-3" size="sm" variant="outline">
        <Link href={thread ? `/inbox/${thread.id}` : "/inbox"}>Open inbox</Link>
      </Button>
    </Panel>
  )
}
