import { Panel } from "@/components/rise/bits"
import type { Graduate } from "@/lib/demo/data"

export function GraduateDetails({ graduate }: { graduate: Graduate }) {
  return (
    <Panel title="Record">
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        {[
          ["Student ID", graduate.sid],
          ["Course", graduate.course],
          ["School", graduate.school],
          ["Faculty", graduate.faculty],
          ["Graduated", graduate.month],
          ["Activity", graduate.activity],
          ["Phone", graduate.phone],
          ["Consent", graduate.consent],
          ["Progress", `${graduate.completion}%`],
          ["Email", graduate.email],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}
