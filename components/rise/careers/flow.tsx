"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Banner, Panel, controlClass, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { RULES } from "@/lib/demo/data"

export function WorkloadFlowScreen() {
  const [tested, setTested] = useState<string | null>(null)
  return (
    <ScreenFrame title="Workload flow" subtitle="How graduates who need support are routed. Publishing the rules does not send a message.">
      <Banner>The first matching rule wins. Publishing these rules assigns work. It does not message a graduate.</Banner>
      <div className="space-y-3">
        {RULES.map((rule, index) => (
          <div key={rule.when} className="rounded-xl border bg-card p-4 text-sm">
            <p className="text-xs text-muted-foreground">Rule {index + 1}</p>
            <p className="mt-1"><span className="font-medium">When</span> {rule.when}</p>
            <p><span className="font-medium">Then</span> {rule.then}</p>
            <p className="text-xs text-muted-foreground">{rule.hits}</p>
          </div>
        ))}
      </div>
      <Panel title="Test a graduate">
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-sm">
            <span className="mb-1 block text-xs text-muted-foreground">Graduate</span>
            <select className={controlClass} id="rule-test" defaultValue="noah">
              <option value="noah">Noah Clarke · Computing · amber</option>
              <option value="freya">Freya Holt · Nursing · green</option>
              <option value="amara">Amara Okafor · Marketing · red</option>
            </select>
          </label>
          <Button
            onClick={() => {
              const select = document.getElementById("rule-test") as HTMLSelectElement | null
              const value = select?.value
              setTested(value === "freya" ? "Marcus Lee · Nursing rule" : value === "amara" ? "Jas Patel · red Business or Marketing rule" : "No rule matched. Noah stays in the unassigned queue.")
            }}
          >
            Test
          </Button>
          <Button variant="outline" onClick={() => demoToast("Rules published. No message was sent.")}>Publish rules</Button>
        </div>
        {tested ? <p className="mt-3 text-sm">{tested}</p> : null}
      </Panel>
    </ScreenFrame>
  )
}
