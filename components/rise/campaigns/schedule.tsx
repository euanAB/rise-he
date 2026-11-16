import { Panel } from "@/components/rise/bits"

const lanes = [
  ["All graduates", "Day 0 · 20 Oct", "WhatsApp invite", "Sent · 1,764 delivered"],
  ["Not started after 3 days", "Day 3", "Email reminder", "Sent · 702"],
  ["Partial completers", "Day 7", "WhatsApp resume", "Sent · 268"],
  ["Still not started", "Day 12", "Phone-assist queue", "In progress · 41"],
]

export function BuilderSchedule() {
  return (
    <Panel title="Schedule" subtitle="Computed from the window, buffer, lead time and duration.">
      <ul className="space-y-3">
        {lanes.map(([who, when, what, status]) => (
          <li key={who} className="grid gap-1 rounded-lg border px-3 py-2 text-sm sm:grid-cols-4">
            <span className="font-medium">{who}</span>
            <span className="font-mono text-xs">{when}</span>
            <span>{what}</span>
            <span className="text-muted-foreground">{status}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
