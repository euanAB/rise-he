"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Panel, RagBadge, demoToast } from "@/components/rise/bits"
import { REVIEW_GROUPS, campaignForBuilder, fmt } from "@/lib/demo/data"

export function BuilderReview() {
  const params = useParams<{ id: string }>()
  const campaign = campaignForBuilder(params.id)
  const [heReviewed, setHeReviewed] = useState(false)
  const fails = 0
  const status = campaign?.status ?? "Draft"
  const live = status === "Live" || status === "Completed"
  const inReview = status === "In review"
  const approved = status === "Approved"

  return (
    <>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-card p-4">
        <p className="font-mono text-4xl font-semibold">84<span className="text-lg text-muted-foreground">/100</span></p>
        <div className="min-w-0 flex-1">
          <p className="font-medium">Good, with items to improve</p>
          <p className="text-sm text-muted-foreground">
            {fails ? `${fails} must be fixed before review.` : live ? "This version is already live." : (inReview || approved) && !heReviewed ? "HE specialist review is required before this goes live." : inReview ? "Ready to approve. Approval does not send." : approved ? "Ready to go live. Go live is the explicit simulation. Graduates are not messaged from this demo." : "Nothing is blocking submit for review."}
            {" "}Warnings should be read before approval. {fmt(campaign?.audience ?? 0)} unique graduates · 64 unknown Jisc window dates stay held back.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {heReviewed ? null : <Button variant="outline" onClick={() => { setHeReviewed(true); demoToast("Example HE review recorded. This is not HE sign-off. Nothing was sent.") }}>Record HE specialist review (example)</Button>}
          {live ? null : inReview ? (
            <Button disabled={Boolean(fails) || !heReviewed} onClick={() => demoToast("Approved. Nothing was sent.")}>Approve</Button>
          ) : approved ? (
            <Button disabled={!heReviewed} onClick={() => demoToast("Go-live simulated. No graduate was messaged.")}>Go live</Button>
          ) : (
            <Button disabled={Boolean(fails)} onClick={() => demoToast("Submitted for review. Nothing was sent.")}>Submit for approval</Button>
          )}
        </div>
      </div>
      {REVIEW_GROUPS.map((group) => (
        <Panel key={group.name} title={group.name}>
          <ul className="space-y-2 text-sm">
            {group.items.map((item) => {
              const heItem = item.text.includes("HE specialist")
              const ok = heItem ? heReviewed : item.ok
              return (
                <li key={item.text} className="flex gap-2">
                  <RagBadge rag={ok ? "green" : "amber"} label={ok ? "Pass" : "Check"} />
                  <span>{heItem && heReviewed ? "HE specialist review recorded for this example. This demo record is not HE sign-off." : item.text}</span>
                </li>
              )
            })}
          </ul>
        </Panel>
      ))}
    </>
  )
}
