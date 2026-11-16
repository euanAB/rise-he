import { Panel } from "@/components/rise/bits"
import type { Graduate } from "@/lib/demo/data"

export function GraduateResponses({ graduate }: { graduate: Graduate }) {
  return (
    <Panel title="Answers" subtitle={graduate.answers.length ? "Each answer keeps where it was given." : "No answers yet."} bodyClassName="p-0">
      {graduate.answers.length ? (
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["#", "Question", "Answer", "Via"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {graduate.answers.map((answer) => (
              <tr key={answer.n} className="border-b last:border-0">
                <td className="px-4 py-2 font-mono text-xs">{answer.n}</td>
                <td className="px-4 py-2">{answer.question}</td>
                <td className="px-4 py-2">{answer.answer}</td>
                <td className="px-4 py-2 text-muted-foreground">{answer.via}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="p-4 text-sm text-muted-foreground">Nothing saved yet. A reminder does not start from this tab.</p>
      )}
    </Panel>
  )
}
