"use client"

import { Button } from "@/components/ui/button"
import { Field, Panel, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function BillingPreferencesScreen() {
  return (
    <ScreenFrame title="Preferences" subtitle="Billing contacts and where invoices are sent.">
      <Panel title="Where invoices go">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Billing contact"><input className={controlClass} defaultValue="finance@bucks.example" /></Field>
          <Field label="Purchase order"><input className={controlClass} defaultValue="PO-0000 (example)" /></Field>
          <Field label="VAT number"><input className={controlClass} defaultValue="GB000000000 (example)" /></Field>
        </div>
        <Button className="mt-4" onClick={() => demoToast("Billing preferences saved as an example. No invoice was sent.")}>Save preferences</Button>
      </Panel>
    </ScreenFrame>
  )
}
