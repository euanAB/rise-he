"use client"

import { Panel, demoToast } from "@/components/rise/bits"

export function AccountNotifications() {
  const rows = ["A graduate moves to red", "A case is assigned to you", "A call back is due", "Jisc timing is at risk", "A campaign needs review"]
  return (
    <Panel title="Notifications" subtitle="Similar alerts are grouped." bodyClassName="overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="text-left text-xs text-muted-foreground">
          <tr className="border-b">
            <th className="px-4 py-2 font-medium">Tell me when</th>
            <th className="px-4 py-2 font-medium">In the portal</th>
            <th className="px-4 py-2 font-medium">By email</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-b last:border-0">
              <td className="px-4 py-3">{row}</td>
              <td className="px-4 py-3"><input type="checkbox" defaultChecked aria-label={`${row} in the portal`} onChange={() => demoToast("Saved")} /></td>
              <td className="px-4 py-3"><input type="checkbox" defaultChecked aria-label={`${row} by email`} onChange={() => demoToast("Saved")} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  )
}
