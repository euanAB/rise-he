import { Panel } from "@/components/rise/bits"

export function ReportResults() {
  return (
    <Panel title="Main activity" subtitle="Only graduates who were asked the question. Example completed responses.">
      {[
        ["Employed or self-employed", 62],
        ["In education", 14],
        ["Portfolio", 8],
        ["Looking for a job", 11],
        ["Other", 5],
      ].map(([label, value]) => (
        <div key={String(label)} className="mb-2 grid grid-cols-[180px_1fr_40px] items-center gap-3 text-sm">
          <span>{label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-primary" style={{ width: `${value}%` }} /></span>
          <span className="font-mono text-xs">{value}%</span>
        </div>
      ))}
    </Panel>
  )
}
