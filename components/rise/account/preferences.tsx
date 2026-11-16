"use client"

import { Button } from "@/components/ui/button"
import { Field, Panel, controlClass, demoToast } from "@/components/rise/bits"

export function AccountPreferences() {
  return (
    <Panel title="Preferences">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Open the portal on">
          <select className={controlClass} defaultValue="Home"><option>Home</option><option>Careers</option><option>Students</option><option>Analytics</option></select>
        </Field>
        <Field label="Time zone"><input className={controlClass} defaultValue="Europe/London" readOnly /></Field>
      </div>
      <Button className="mt-4" onClick={() => demoToast("Preferences saved on this browser only.")}>Save preferences</Button>
    </Panel>
  )
}
