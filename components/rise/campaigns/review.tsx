import { Panel, RagBadge } from "@/components/rise/bits"
import { REVIEW_GROUPS } from "@/lib/demo/data"

export function BuilderReview() {
  return (
    <>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-card p-4">
        <p className="font-mono text-4xl font-semibold">84<span className="text-lg text-muted-foreground">/100</span></p>
        <div>
          <p className="font-medium">Good, with items to improve</p>
          <p className="text-sm text-muted-foreground">Nothing is blocking a review. Three warnings should be read before approval.</p>
        </div>
      </div>
      {REVIEW_GROUPS.map((group) => (
        <Panel key={group.name} title={group.name}>
          <ul className="space-y-2 text-sm">
            {group.items.map((item) => (
              <li key={item.text} className="flex gap-2">
                <RagBadge rag={item.ok ? "green" : "amber"} label={item.ok ? "Pass" : "Check"} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </>
  )
}
