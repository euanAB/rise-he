import { Panel, ProgressCell } from "@/components/rise/bits"
import type { Graduate } from "@/lib/demo/data"

export function GraduateProgress({ graduate }: { graduate: Graduate }) {
  return (
    <Panel title="Progress" subtitle="Answered ÷ applicable questions, not a fixed 7 of 7.">
      <p className="font-mono text-4xl font-semibold">{graduate.completion}%</p>
      <ProgressCell value={graduate.completion} />
      <p className="mt-3 text-sm text-muted-foreground">
        {graduate.answers.length} answers stored
        {graduate.completion === 100 ? ". Thank-you page would cancel pending reminders." : ". The next session starts at the next applicable question."}
      </p>
    </Panel>
  )
}
