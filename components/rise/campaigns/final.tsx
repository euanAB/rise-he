import { Panel } from "@/components/rise/bits"

export function ReportFinal() {
  return (
    <Panel title="Draft narrative" subtitle="A person edits this before it is shared. It is not an official TEF statement.">
      <div className="space-y-3 text-sm leading-6">
        <p>By 9 Nov 2026, 842 of 1,800 invited graduates had completed the Class of 2025 check-in (46.8%). Progression, an early RISE proxy, is 71.4% (n=842), ahead of the illustrative 68% comparator.</p>
        <p>Skills use is 64.2%, behind the 70% objective. Response rate is the larger gap against the 60% target. 318 graduates in the example cohort are Jisc ready: check-in complete, both lights green, details verified, and happy to be contacted.</p>
        <p>365 answered graduates are red or amber on the TEF lens. The suggested actions are support, not coaching of later Graduate Outcomes answers. WhatsApp read-unknown stays unknown.</p>
      </div>
    </Panel>
  )
}
