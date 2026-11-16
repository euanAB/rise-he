import { Panel, StatusPill } from "@/components/rise/bits"
import { VERSIONS } from "@/lib/demo/data"

export function BuilderVersions() {
  return (
    <Panel bodyClassName="overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="text-left text-xs text-muted-foreground">
          <tr className="border-b">
            {["Version", "Status", "When", "Who", "Note"].map((heading) => (
              <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {VERSIONS.map((version) => (
            <tr key={version.id} className="border-b last:border-0">
              <td className="px-4 py-3 font-mono">{version.id}</td>
              <td className="px-4 py-3"><StatusPill status={version.status === "Live" ? "Live" : "Draft"} /></td>
              <td className="px-4 py-3 font-mono text-xs">{version.when}</td>
              <td className="px-4 py-3">{version.who}</td>
              <td className="px-4 py-3 text-muted-foreground">{version.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  )
}
