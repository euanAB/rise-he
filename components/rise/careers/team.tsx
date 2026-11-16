import { Banner, Panel } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { ADVISERS } from "@/lib/demo/data"

export function TeamScreen() {
  return (
    <ScreenFrame title="Team analytics" subtitle="Workload by adviser. This is not a performance score.">
      <Banner>This is workload, not a score. There is no leaderboard. Historical credit stays with the adviser who did the work.</Banner>
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Adviser", "Open cases", "Capacity", "Calls logged", "Messages logged"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ADVISERS.map((adviser) => (
              <tr key={adviser.name} className="border-b last:border-0">
                <td className="px-4 py-3">{adviser.name}<div className="text-xs text-muted-foreground">{adviser.subjects}</div></td>
                <td className="px-4 py-3 font-mono">{adviser.caseload}</td>
                <td className="px-4 py-3 font-mono">{adviser.capacity}</td>
                <td className="px-4 py-3 font-mono">{adviser.calls}</td>
                <td className="px-4 py-3 font-mono">{adviser.messages}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
