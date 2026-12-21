"use client"

import { Button } from "@/components/ui/button"
import { Panel, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function BrandingScreen() {
  return (
    <ScreenFrame
      title="Branding and domain"
      subtitle="Logo, survey domain and the branded page look."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Panel title="Domain" subtitle="survey.bucks.example">
        <ol className="list-decimal space-y-2 pl-4 text-sm">
          <li>Add the TXT record RISE gives you.</li>
          <li>Point the CNAME at the portal once the TXT check passes.</li>
          <li>The certificate is issued after that. It is pending in this example.</li>
        </ol>
        <div className="mt-4 flex gap-2">
          <span className="size-8 rounded-md bg-primary" aria-label="Navy" />
          <span className="size-8 rounded-md bg-brand-teal" aria-label="Teal" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">The hostname of another tenant is never served from this workspace.</p>
      </Panel>
    </ScreenFrame>
  )
}
