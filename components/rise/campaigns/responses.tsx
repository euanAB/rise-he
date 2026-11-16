import { GraduateLink, Panel } from "@/components/rise/bits"
import { GRADUATES } from "@/lib/demo/data"

export function ReportResponses() {
  const rows = GRADUATES.flatMap((graduate) => graduate.answers.slice(0, 1).map((answer) => ({ graduate, answer }))).slice(0, 8)
  return (
    <Panel title="Recent answers" subtitle="A sample. Each row keeps the origin of the answer." bodyClassName="overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="text-left text-xs text-muted-foreground">
          <tr className="border-b">
            {["Graduate", "Question", "Answer", "Via"].map((heading) => (
              <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ graduate, answer }) => (
            <tr key={graduate.id + answer.question} className="border-b last:border-0">
              <td className="px-4 py-2"><GraduateLink id={graduate.id} name={graduate.name} /></td>
              <td className="px-4 py-2">{answer.question}</td>
              <td className="px-4 py-2">{answer.answer}</td>
              <td className="px-4 py-2 text-muted-foreground">{answer.via}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  )
}
