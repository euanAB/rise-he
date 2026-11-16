import { Banner, Panel, RagBadge } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"
import { GRADUATES } from "@/lib/demo/data"

export function BillingOverviewScreen() {
  return (
    <ScreenFrame title="Overview" subtitle="The plan and usage for this university. Amounts on the demo are examples, not a signed price.">
      <div className="grid gap-3 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Your plan</p>
          <p className="mt-1 text-2xl font-semibold">RISE HE Standard</p>
          <p className="text-xs text-muted-foreground">Renews 1 Nov 2027 · £20,000 a year ex VAT · example</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Largest campaign</p>
          <p className="mt-1 font-mono text-2xl font-semibold">1,800</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: "60%" }} /></div>
          <p className="mt-1 text-xs text-muted-foreground">of 3,000 graduates allowed per campaign</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Students uploaded</p>
          <p className="mt-1 font-mono text-2xl font-semibold">{GRADUATES.length.toLocaleString("en-GB")}</p>
          <p className="text-xs text-muted-foreground">Sample on screen. Cohort example is 1,800. No upload cap.</p>
        </div>
      </div>
      <Banner>
        <strong>One example price, labelled as such.</strong>{" "}
        <span className="text-muted-foreground">Amounts on the demo are examples, not a signed price. Messages in the plan description are included. Allowance and provider actuals are never added together.</span>
      </Banner>
      <Panel title="Included in the example plan">
        <ul className="space-y-2 text-sm">
          {["Graduate check-in surveys", "Traffic lights for the TEF lens and your objectives", "WhatsApp, SMS and email, with no per-message charge in this example", "Careers caseloads, phone assist and inbox", "Hosted survey page", "End-of-campaign reports"].map((item) => (
            <li key={item} className="flex items-center justify-between gap-3"><span>{item}</span><RagBadge rag="green" label="Included" /></li>
          ))}
        </ul>
      </Panel>
    </ScreenFrame>
  )
}
