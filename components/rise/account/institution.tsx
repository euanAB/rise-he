"use client"

import { Button } from "@/components/ui/button"
import { Field, Panel, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function InstitutionScreen() {
  return (
    <ScreenFrame
      title="Institution"
      subtitle="The university name, UKPRN and timezone."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Panel title="Bucks New University">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Display name"><input className={controlClass} defaultValue="Bucks New University" /></Field>
          <Field label="UKPRN"><input id="ukprn" className={controlClass} defaultValue="10000975" /></Field>
          <Field label="Timezone"><input className={controlClass} defaultValue="Europe/London" readOnly /></Field>
          <Field label="Careers name"><input className={controlClass} defaultValue="Bucks Careers & Employability" /></Field>
        </div>
      </Panel>
    </ScreenFrame>
  )
}
