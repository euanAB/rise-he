"use client"

import { Button } from "@/components/ui/button"
import { Field, Panel, controlClass, demoToast } from "@/components/rise/bits"

export function AccountProfile() {
  return (
    <Panel title="Your profile" subtitle="How colleagues see you. Graduates do not see this page.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="First name"><input className={controlClass} defaultValue="Euan" /></Field>
        <Field label="Last name"><input className={controlClass} defaultValue="M" /></Field>
        <Field label="Job title"><input className={controlClass} defaultValue="Graduate Outcomes Lead" /></Field>
        <Field label="Work phone"><input className={controlClass} defaultValue="07700 900555" /></Field>
        <Field label="Email"><input className={controlClass} defaultValue="euan.m@bucks.example" disabled /></Field>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Email is an example address. A live workspace would take it from single sign-on.</p>
      <Button className="mt-4" onClick={() => demoToast("Profile saved. An audit row would be written.")}>Save changes</Button>
    </Panel>
  )
}
