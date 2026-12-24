export type NavGroup = "Insight" | "Action" | "Account"

export type IconName =
  | "home"
  | "analytics"
  | "students"
  | "traffic"
  | "goals"
  | "flows"
  | "campaigns"
  | "careers"
  | "inbox"
  | "hosted"
  | "notifications"
  | "support"
  | "settings"
  | "billing"

export type NavChild = {
  slug: string
  label: string
  description: string
  href?: string
}

export type NavItem = {
  href: string
  label: string
  icon: IconName
  group: NavGroup
  description: string
  children?: NavChild[]
}

export const NAV_GROUPS: NavGroup[] = ["Insight", "Action", "Account"]

export const PORTAL_NAV: NavItem[] = [
  {
    href: "/",
    label: "Home",
    icon: "home",
    group: "Insight",
    description: "Graduate-outcomes overview for this university. The working dashboard arrives in a later phase.",
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: "analytics",
    group: "Insight",
    description: "Key rates across campaigns.",
    children: [
      { slug: "", label: "Overview", description: "Response rate, progression, use of skills and earnings. Each has a provisional label, which is not a TEF rating." },
      { slug: "engagement", label: "Engagement", description: "Who started, who is part-way and who has finished. Anyone who started counts as a response." },
      { slug: "subjects", label: "Subject and demographic", description: "All three indicators side by side, by subject, teaching institution or demographic group." },
      { slug: "students", label: "Individual students", description: "One table of graduates who need support. A light is not an official TEF grade or a league rank." },
    ],
  },
  {
    href: "/students",
    label: "Profiles",
    icon: "students",
    group: "Insight",
    description: "Every stored student, and the lists you send to.",
    children: [
      { slug: "all", href: "/profiles", label: "All profiles", description: "Every stored student. Storage is not the send cap." },
      { slug: "", label: "Lists", description: "Groups made from conditions or a file. Send to them, or leave them out." },
      { slug: "upload", label: "Upload contacts", description: "Upload a file, name the list, then set the Jisc window and the last date of allowed contact." },
      { slug: "linking", label: "Matching records", description: "Possible duplicates, reviewed by a person. Names are never merged on their own." },
      { slug: "live", label: "Live connection", description: "A live link to the student records system is not agreed yet. Use a file until it is." },
      { slug: "graduate-outcomes", label: "Graduate Outcomes", description: "When the official survey contacts each group, and who it cannot reach yet." },
    ],
  },
  {
    href: "/goals",
    label: "Goals",
    icon: "goals",
    group: "Insight",
    description: "Institution objectives. A target on this page is not an official TEF result.",
  },
  {
    href: "/outreach",
    label: "Outreach",
    icon: "campaigns",
    group: "Action",
    description: "Surveys, one-off messages and automated flows. Opening one does not send anything.",
    children: [
      { slug: "", label: "Start", description: "Choose a survey or a one-off message, then new or follow-up." },
      { slug: "build", href: "/flows/library", label: "Build surveys", description: "Saved surveys to use again. Building one never sends it." },
      { slug: "send-survey", label: "Send a survey", description: "Choose who, which survey and how often to remind them, with a live preview. This makes a draft." },
      { slug: "surveys", href: "/flows/surveys", label: "Send surveys", description: "The check-in list. Complete, part-way and Jisc ready live here." },
      { slug: "messages", href: "/campaigns", label: "One-off messages", description: "Omnichannel sends. Opening one does not send anything." },
      { slug: "flows", href: "/flows", label: "Automated flows", description: "Triggered sequences. A flow may start or chase a survey. It never sends the survey link." },
      { slug: "rewards", label: "Rewards", description: "What students get for finishing a survey, and who is waiting for theirs." },
    ],
  },
  {
    href: "/careers",
    label: "Careers",
    icon: "careers",
    group: "Action",
    description: "The adviser workspace.",
    children: [
      { slug: "", label: "My work", description: "Tasks, call backs, follow-ups and the calendar for the team." },
      { slug: "advisers", label: "Advisers", description: "Each adviser's caseload, tasks, calendar and history. Workload is not a performance score." },
      { slug: "cases", label: "Case manager", description: "The queue as a board, a list, everyone, or a calendar." },
      { slug: "schedule", label: "Schedule", description: "The team week." },
      { slug: "caseload", label: "Caseload", description: "Graduates assigned to an adviser, and the unassigned queue." },
      { slug: "phone", label: "Phone assist", description: "Old address. A call now opens the graduate record, and this page shows Case manager." },
      { slug: "outreach", label: "Outreach", description: "A message to graduates who have not finished. Sending needs a confirmation." },
      { slug: "flow", label: "Call routing", description: "Plain first-match rules. Publishing them does not send a message." },
      { slug: "team", label: "Team analytics", description: "Workload by adviser. This is not a performance score." },
      { slug: "settings", label: "Settings", description: "Default messages, the booking link, referral services and teams." },
    ],
  },
  {
    href: "/inbox",
    label: "Inbox",
    icon: "inbox",
    group: "Action",
    description: "Replies waiting. Nothing here is sent on its own.",
  },
  {
    href: "/hosted-page",
    label: "Student portal",
    icon: "hosted",
    group: "Action",
    description: "Edit what students see when they sign in, and preview it as any student.",
  },
  {
    href: "/notifications",
    label: "Notifications",
    icon: "notifications",
    group: "Account",
    description: "Notices for your team. These never message a graduate.",
  },
  {
    href: "/support",
    label: "Support",
    icon: "support",
    group: "Account",
    description: "Guides and tickets for this university.",
  },
  {
    href: "/settings",
    label: "Settings",
    icon: "settings",
    group: "Account",
    description: "Institution, access and data.",
    children: [
      { slug: "institution", label: "Institution", description: "The university name, UKPRN and timezone." },
      { slug: "users", label: "Users & roles", description: "Who can sign in, and the 90-day lock. The lock cannot be switched off." },
      { slug: "cohorts", label: "Cohorts & timing", description: "A rollup of each list's Jisc window. Edit the dates on the list." },
      { slug: "benchmarks", label: "Benchmarks", description: "The published figures your scores are compared with, by subject." },
      { slug: "reminders", label: "Reminders", description: "Reminder plans, pauses, limits and what happens when a student opens, replies or goes quiet." },
      { slug: "branding", label: "Branding & domain", description: "Logo, survey domain and the branded page look." },
      { slug: "security", label: "Security & SSO", description: "Single sign-on and sign-in rules." },
      { slug: "data", label: "Data & GDPR", description: "Consent, retention and subject-access requests." },
      { slug: "audit", label: "Audit", description: "An append-only record of changes. Rows are not edited or deleted." },
      { slug: "feedback", label: "Feedback", description: "Notes left on a screen. Open a request to see the address, the snippet and the feedback." },
    ],
  },
  {
    href: "/billing",
    label: "Billing",
    icon: "billing",
    group: "Account",
    description: "Plan, usage and invoices.",
    children: [
      { slug: "overview", label: "Overview", description: "The plan and usage for this university. Amounts on the demo are examples, not a signed price." },
      { slug: "invoices", label: "Payments & invoices", description: "Invoices for this university only." },
      { slug: "preferences", label: "Preferences", description: "Billing contacts and where invoices are sent." },
    ],
  },
]

export const METRIC_IDS = ["progression", "skills", "fit", "salary", "response", "time", "need"] as const

export const BUILDER_STEPS: NavChild[] = [
  { slug: "", label: "Setup guide", description: "Six steps before anything can be approved." },
  { slug: "goals", label: "Audience and purpose", description: "Who the survey reaches, on which channels, and what it is for." },
  { slug: "flow", label: "Questions", description: "The questions, the paths between them and the messages." },
  { slug: "logic", label: "Survey logic", description: "Which questions are asked, and when." },
  { slug: "schedule", label: "Schedule", description: "Dates computed from the Jisc window." },
  { slug: "preview", label: "Preview", description: "The survey as a named graduate would see it." },
  { slug: "review", label: "Review", description: "Checks before a person approves." },
  { slug: "versions", label: "Versions", description: "What has been published." },
]

export const REPORT_TABS: NavChild[] = [
  { slug: "", label: "Summary", description: "Completion and where answers were given." },
  { slug: "people", label: "People", description: "Graduates in this survey." },
  { slug: "results", label: "Results", description: "Answers to the questions that were asked." },
  { slug: "responses", label: "Responses", description: "Individual answers, with their origin." },
  { slug: "rewards", label: "Rewards", description: "Who has earned a reward for this survey, and who is still waiting." },
  { slug: "final", label: "Final report", description: "A draft narrative. It is not an official TEF statement." },
]

export const GRADUATE_TABS: NavChild[] = [
  { slug: "", label: "Details", description: "The graduate record." },
  { slug: "responses", label: "Responses", description: "Answers, each with where it was given." },
  { slug: "progress", label: "Survey progress", description: "How far through the applicable questions." },
  { slug: "messages", label: "Messages", description: "The one-to-one thread, when there is one." },
  { slug: "overview", label: "Overview", description: "Account, contact details, lists, messages, sign-ins and the data held on this person." },
  { slug: "audit", label: "Audit", description: "Append-only events on this record." },
]

export const ACCOUNT_SECTIONS: NavChild[] = [
  { slug: "", label: "Profile", description: "How colleagues see you." },
  { slug: "security", label: "Security", description: "Sign-in, two-step verification, and the 90-day lock." },
  { slug: "notifications", label: "Notifications", description: "What reaches you in the portal and by email." },
  { slug: "preferences", label: "Preferences", description: "Landing page and timezone." },
]

export function childHref(item: NavItem, child: NavChild) {
  if (child.href) return child.href
  return child.slug ? `${item.href}/${child.slug}` : item.href
}

export function nestedHref(base: string, child: NavChild) {
  return child.slug ? `${base}/${child.slug}` : base
}

export function builderHref(campaignId: string, slug = "") {
  return slug ? `/flows/surveys/${campaignId}/builder/${slug}` : `/flows/surveys/${campaignId}/builder`
}

export function reportHref(campaignId: string, slug = "") {
  return slug ? `/flows/surveys/${campaignId}/report/${slug}` : `/flows/surveys/${campaignId}/report`
}

export function graduateHref(graduateId: string, slug = "") {
  return slug ? `/graduates/${graduateId}/${slug}` : `/graduates/${graduateId}`
}

export function accountHref(slug = "") {
  return slug ? `/account/${slug}` : "/account"
}

function knownSlug(steps: NavChild[], slug?: string) {
  const key = slug ?? ""
  return steps.some((step) => step.slug === key) ? steps.find((step) => step.slug === key) ?? null : null
}

export function resolveBuilderStep(slug?: string) {
  return knownSlug(BUILDER_STEPS, slug)
}

export function resolveReportTab(slug?: string) {
  return knownSlug(REPORT_TABS, slug)
}

export function resolveGraduateTab(slug?: string) {
  return knownSlug(GRADUATE_TABS, slug)
}

export function resolveAccountSection(slug?: string) {
  return knownSlug(ACCOUNT_SECTIONS, slug)
}

export function resolveMetricId(id: string) {
  return (METRIC_IDS as readonly string[]).includes(id) ? id : null
}

/** Every established portal path, using the demo record ids. */
export function portalPaths() {
  const campaignId = "c25"
  const graduateId = "amara"
  const paths = ["/", "/analytics/metrics", "/analytics/deliverability", "/analytics/custom", "/goals", "/flows", "/flows/library/lib-he", "/flows/library/lib-he/preview", "/flows/library/lib-he/uses", "/flows/surveys", "/campaigns", "/campaigns/dropin", "/campaigns/dropin/report", "/campaigns/event-reminder", "/flows/jisc-date", "/flows/clicked-noreply", "/inbox", "/hosted-page", "/notifications", "/support"]
  for (const item of PORTAL_NAV) {
    if (!item.children) continue
    for (const child of item.children) paths.push(childHref(item, child))
  }
  for (const id of METRIC_IDS) paths.push(`/analytics/metrics/${id}`)
  for (const step of BUILDER_STEPS) paths.push(builderHref(campaignId, step.slug))
  for (const tab of REPORT_TABS) paths.push(reportHref(campaignId, tab.slug))
  for (const tab of GRADUATE_TABS) paths.push(graduateHref(graduateId, tab.slug))
  for (const section of ACCOUNT_SECTIONS) paths.push(accountHref(section.slug))
  paths.push("/careers/phone/joel", "/inbox/amara", "/students/lists/new", "/students/lists/l1", "/students/lists/l1/report", "/students/lists/l1/edit", "/students/lists/l1/settings", "/careers/advisers/jas-patel")
  return [...new Set(paths)]
}

export function itemHref(item: NavItem) {
  if (!item.children?.length) return item.href
  return childHref(item, item.children[0])
}

export function isItemActive(item: NavItem, pathname: string) {
  if (item.href === "/") return pathname === "/"
  if (item.children?.some((child) => child.href && (pathname === child.href || pathname.startsWith(`${child.href}/`)))) return true
  return pathname === item.href || pathname.startsWith(`${item.href}/`)
}

export function resolveSection(base: string, section?: string[]) {
  const item = PORTAL_NAV.find((entry) => entry.href === base)
  if (!item) return null
  if (section && section.length > 1) return null
  if (!item.children) {
    if (section?.length) return null
    return { title: item.label, description: item.description }
  }
  const slug = section?.[0] ?? ""
  const child = item.children.find((entry) => entry.slug === slug)
  if (!child) return null
  return { title: child.label, description: child.description }
}

/** Labels in sidebar order, used by the shell test. */
export function sidebarLabels() {
  return PORTAL_NAV.map((item) => item.label)
}
