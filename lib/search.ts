import { FLOWS, FLOW_SURVEYS, GRADUATES, SEND_CAMPAIGNS, THREADS } from "@/lib/demo/data"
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

  for (const survey of FLOW_SURVEYS) {
    if (`${survey.name} ${survey.cohort}`.toLowerCase().includes(q)) {
      hits.push({
        href: `/flows/surveys/${survey.id}/builder`,
        title: survey.name,
        meta: survey.status,
        kind: "Flow Survey",
      })
    }
  }

  for (const campaign of SEND_CAMPAIGNS) {
    if (`${campaign.name} ${campaign.purpose}`.toLowerCase().includes(q)) {
      hits.push({
        href: `/campaigns/${campaign.id}`,
        title: campaign.name,
        meta: campaign.status,
        kind: "Campaign",
      })
    }
  }

  for (const flow of FLOWS) {
    if (`${flow.name} ${flow.trigger}`.toLowerCase().includes(q)) {
      hits.push({
        href: `/flows/${flow.id}`,
        title: flow.name,
        meta: flow.status,
        kind: "Flow",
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
