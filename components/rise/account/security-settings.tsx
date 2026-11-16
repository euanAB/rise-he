"use client"

import { Button } from "@/components/ui/button"
import { Banner, Field, Panel, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function SecuritySettingsScreen() {
  return (
    <ScreenFrame
      title="Security and SSO"
      subtitle="Single sign-on and sign-in rules."
      primaryAction={<Button onClick={() => demoToast("Saved. A live workspace would write an audit row.")}>Save</Button>}
    >
      <Banner>Single sign-on is not turned on in this demo. Turning it on needs a tested identity provider. It is not a switch on this page.</Banner>
      <Panel title="SAML">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Entity ID"><input className={controlClass} defaultValue="https://bucks.example/saml" disabled /></Field>
          <Field label="Sign-in URL"><input className={controlClass} defaultValue="https://login.bucks.example/sso" disabled /></Field>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">An identity-provider admin claim alone would grant nothing. A locked user stays locked through SSO.</p>
      </Panel>
    </ScreenFrame>
  )
}
