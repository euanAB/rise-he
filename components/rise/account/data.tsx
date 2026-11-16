"use client"

import { Button } from "@/components/ui/button"
import { Banner, Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function DataScreen() {
  return (
    <ScreenFrame
      title="Data and GDPR"
      subtitle="Consent, retention and subject-access requests."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Panel title="Retention">
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between gap-3"><span>Raw survey responses</span><span className="font-mono">24 months</span></li>
          <li className="flex justify-between gap-3"><span>Import rows</span><span>Short-lived, then deleted</span></li>
          <li className="flex justify-between gap-3"><span>Aggregates</span><span>Kept after erasure</span></li>
        </ul>
      </Panel>
      <Panel title="Subject access" subtitle="One example request. It does not export a real person.">
        <p className="text-sm">Amara Okafor · requested 2 Nov · JSON, CSV and PDF would be prepared for an authorised admin.</p>
        <Button className="mt-3" size="sm" variant="outline" onClick={() => demoToast("Export queued. It would be audited. Nothing downloaded.")}>Prepare export</Button>
      </Panel>
      <Banner tone="warning">An opt-out on one channel is never bypassed by sending on another.</Banner>
    </ScreenFrame>
  )
}
