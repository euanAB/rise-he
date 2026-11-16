import { CAMPAIGNS, GRADUATES, THREADS } from "@/lib/demo/data"
import { PORTAL_NAV, childHref, itemHref } from "@/lib/navigation"

export type SearchHit = {
  href: string
  title: string
  meta: string
  kind: string
}

export function searchPortal(raw: string): SearchHit[] {
  const q = raw.trim().toLowerCase()
  if (!q) return []
  const hits: SearchHit[] = []

  for (const graduate of GRADUATES) {
    const haystack = `${graduate.name} ${graduate.sid} ${graduate.course} ${graduate.email}`.toLowerCase()
    if (haystack.includes(q)) {
      hits.push({
        href: `/graduates/${graduate.id}`,
        title: graduate.name,
        meta: [graduate.sid, graduate.course].join(" · "),
        kind: "Graduate",
      })
    }
  }

  for (const campaign of CAMPAIGNS) {
    if (`${campaign.name} ${campaign.cohort}`.toLowerCase().includes(q)) {
      hits.push({
        href: `/campaigns/${campaign.id}/builder`,
        title: campaign.name,
        meta: campaign.status,
        kind: "Campaign",
      })
    }
  }

  for (const thread of THREADS) {
    const graduate = GRADUATES.find((person) => person.id === thread.graduateId)
    if (!graduate) continue
    if (`${graduate.name} ${thread.channel}`.toLowerCase().includes(q) && hits.every((hit) => hit.href !== `/inbox/${thread.id}`)) {
      hits.push({
        href: `/inbox/${thread.id}`,
        title: graduate.name,
        meta: thread.channel,
        kind: "Inbox",
      })
    }
  }

  for (const item of PORTAL_NAV) {
    if (item.label.toLowerCase().includes(q)) {
      hits.push({ href: itemHref(item), title: item.label, meta: "Page", kind: "Page" })
    }
    for (const child of item.children ?? []) {
      if (child.label.toLowerCase().includes(q)) {
        hits.push({ href: childHref(item, child), title: child.label, meta: item.label, kind: "Page" })
      }
    }
  }

  return hits.slice(0, 8)
}
