import { Panel } from "@/components/rise/bits"
import { AUDIT, type Graduate } from "@/lib/demo/data"

export function GraduateAudit({ graduate }: { graduate: Graduate }) {
  const rows = AUDIT.filter((event) => event.detail.includes(graduate.name.split(" ")[0]) || event.detail.includes(graduate.name)).concat(AUDIT.slice(0, 2)).slice(0, 4)
  return (
    <Panel title="Audit" subtitle="Append-only. Rows on this record are examples." bodyClassName="p-0">
      <ul>
        {rows.map((event) => (
          <li key={event.when + event.what} className="border-b px-4 py-3 text-sm last:border-0">
            <span className="font-mono text-xs text-muted-foreground">{event.when}</span>
            <p><span className="font-medium">{event.who}</span> {event.what}</p>
            <p className="text-muted-foreground">{event.detail}</p>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
