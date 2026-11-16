"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Panel, StatusPill, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { IMPORTS } from "@/lib/demo/data"

export function UploadScreen() {
  const [stage, setStage] = useState<"idle" | "dry">("idle")
  return (
    <ScreenFrame
      title="Upload"
      subtitle="A dry run writes nothing. Confirming an import is a separate step."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("Export queued. It is permissioned and would be audited.")}>Export</Button>}
      primaryAction={<Button asChild><Link href="/students/upload">Import graduates</Link></Button>}
    >
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card px-6 py-12 text-center lg:col-span-3">
          <p className="font-medium">Drop a CSV or XLSX export</p>
          <p className="max-w-md text-sm text-muted-foreground">Columns are mapped, rows are matched on student ID, and a dry run runs first. Nothing is written until you confirm.</p>
          <Button onClick={() => { setStage("dry"); demoToast("Dry run only. 1,800 rows checked, 8 would be rejected. Nothing was written.") }}>
            Run a dry run on the example file
          </Button>
          {stage === "dry" ? (
            <p className="text-sm">Dry run result: 1,792 would import, 8 rejected (missing student ID). Confirm is still required.</p>
          ) : null}
        </div>
        <Panel className="lg:col-span-2" title="Before you import">
          <ol className="list-decimal space-y-2 pl-4 text-sm">
            <li>Map columns and preview 20 rows.</li>
            <li>Dry run: validation and a duplicate report.</li>
            <li>Confirm the import. It can be rolled back.</li>
            <li>Reconcile source, imported and rejected.</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">Imported answers keep their true origin. If the origin is unknown, they are marked unknown.</p>
        </Panel>
      </div>
      <Panel title="Import history" subtitle="Every run would be audited" bodyClassName="overflow-x-auto p-0">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr className="border-b">
              {["Started", "File", "Method", "Source", "Imported", "Rejected", "Status"].map((heading) => (
                <th key={heading} className="px-4 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {IMPORTS.map((job) => (
              <tr key={job.when + job.method} className="border-b last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{job.when}</td>
                <td className="px-4 py-3">{job.file}</td>
                <td className="px-4 py-3">{job.method}</td>
                <td className="px-4 py-3 font-mono">{job.source}</td>
                <td className="px-4 py-3 font-mono">{job.imported}</td>
                <td className="px-4 py-3 font-mono">{job.rejected}</td>
                <td className="px-4 py-3"><StatusPill status={job.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </ScreenFrame>
  )
}
