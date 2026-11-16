"use client"

import { Button } from "@/components/ui/button"
import { Panel, StatusPill, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { INVOICES } from "@/lib/demo/data"

export function InvoicesScreen() {
  return (
    <ScreenFrame title="Payments and invoices" subtitle="Invoices for this university only.">
      <Panel bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Invoice", "Date", "Description", "Net", "VAT", "Status"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVOICES.map((invoice) => (
              <tr key={invoice.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{invoice.id}</td>
                <td className="px-4 py-3 font-mono text-xs">{invoice.date}</td>
                <td className="px-4 py-3">{invoice.description}</td>
                <td className="px-4 py-3 font-mono">{invoice.net}</td>
                <td className="px-4 py-3 font-mono">{invoice.vat}</td>
                <td className="px-4 py-3"><StatusPill status={invoice.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4">
          <Button size="sm" variant="outline" onClick={() => demoToast("PDF download is off in this demo.")}>Download PDF</Button>
        </div>
      </Panel>
    </ScreenFrame>
  )
}
