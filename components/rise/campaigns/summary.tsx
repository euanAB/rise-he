import { Banner, Panel } from "@/components/rise/bits"
import { fmt, type Campaign } from "@/lib/demo/data"

export function ReportSummary({ campaign }: { campaign: Campaign }) {
  const pct = campaign.audience ? ((campaign.completed / campaign.audience) * 100).toFixed(1) : "0.0"
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Completed", `${fmt(campaign.completed)} / ${fmt(campaign.audience)}`],
          ["Completion", `${pct}%`],
          ["Part-way", fmt(campaign.partial)],
          ["Jisc ready", fmt(campaign.jiscReady)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 font-mono text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <Banner>Completion is fully completed ÷ audience. Part-way graduates are not in the numerator. Read-unknown WhatsApp messages are not treated as opened.</Banner>
      <Panel title="By route" subtitle="Where completed answers were given">
        <ul className="grid gap-3 text-sm sm:grid-cols-3">
          <li>Branded page <span className="font-mono">512 · 60.8%</span></li>
          <li>WhatsApp automated <span className="font-mono">268 · 31.8%</span></li>
          <li>Careers-assisted <span className="font-mono">62 · 7.4%</span></li>
        </ul>
      </Panel>
    </>
  )
}
