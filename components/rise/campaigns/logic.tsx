import { Panel } from "@/components/rise/bits"

const questions = [
  ["Main activity", "Everyone", "Six options, including employed, education, portfolio, looking for work, applying to study, and other."],
  ["Employment type", "If employed", "Full-time, part-time, self-employed, or volunteering."],
  ["Salary band", "If employed", "Bands from under £24k to over £45k."],
  ["Course and institution", "If in education", "Level, name, place and end date."],
  ["Fits future plans", "Everyone", "A disagree answer asks what would help."],
  ["Using what I learned", "Everyone", "A disagree answer asks why."],
  ["If you chose again", "Everyone", "Subject, provider, qualification, and something different."],
  ["Life satisfaction", "Everyone", "0 to 10. Not a diagnosis."],
]

export function BuilderLogic() {
  return (
    <Panel title="2026 HE Version 2" subtitle="46 questions in the catalogue. About 16 are asked on a typical path. HE specialist review is still outstanding.">
      <ul className="divide-y">
        {questions.map(([title, when, detail]) => (
          <li key={title} className="grid gap-1 py-3 sm:grid-cols-[220px_160px_1fr] sm:gap-3">
            <span className="font-medium">{title}</span>
            <span className="text-xs text-muted-foreground">{when}</span>
            <span className="text-sm text-muted-foreground">{detail}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
