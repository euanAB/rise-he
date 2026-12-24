export type DemoSnap = {
  route: string
  tabs: Record<string, string>
  grad?: string
  campaign?: string
  metric?: string | null
  call?: string
  ibk?: string
  acctTab?: string
  search?: string
  listId?: string | null
  listPage?: string | null
  adviser?: string | null
  estate?: string | null
  mlens?: string | null
}

const ANALYTICS: Record<string, string> = {
  dash: "",
  engagement: "engagement",
  subject: "subjects",
  metrics: "metrics",
  bench: "benchmarks",
  deliver: "deliverability",
  custom: "custom",
}
const STUDENTS: Record<string, string> = {
  lists: "",
  upload: "upload",
  linking: "linking",
  live: "live",
  go: "graduate-outcomes",
}
const CAREERS: Record<string, string> = {
  overview: "",
  cases: "cases",
  schedule: "schedule",
  advisers: "advisers",
  caseload: "caseload",
  phone: "phone",
  outreach: "outreach",
  flow: "flow",
  team: "team",
  csettings: "settings",
}
const SETUP: Record<string, string> = {
  institution: "institution",
  users: "users",
  cohorts: "cohorts",
  benchmarks: "benchmarks",
  reminders: "reminders",
  branding: "branding",
  sso: "security",
  gdpr: "data",
  audit: "audit",
  feedback: "feedback",
}
const BILLING: Record<string, string> = {
  overview: "overview",
  invoices: "invoices",
  prefs: "preferences",
}
const BUILDER: Record<string, string> = {
  guide: "",
  goals: "goals",
  flow: "flow",
  logic: "logic",
  schedule: "schedule",
  preview: "preview",
  review: "review",
  versions: "versions",
}
const REPORT: Record<string, string> = {
  summary: "",
  people: "people",
  results: "results",
  responses: "responses",
  rewards: "rewards",
  final: "final",
}
const GRADUATE: Record<string, string> = {
  details: "",
  everything: "overview",
  responses: "responses",
  progress: "progress",
  messages: "messages",
  audit: "audit",
}
const ACCOUNT: Record<string, string> = {
  profile: "",
  security: "security",
  notifications: "notifications",
  prefs: "preferences",
}

/** Pages of one list besides its people. */
const LIST_PAGES = ["report", "edit", "settings"]

function invert(map: Record<string, string>) {
  return Object.fromEntries(Object.entries(map).map(([key, slug]) => [slug, key]))
}

const FROM_ANALYTICS = invert(ANALYTICS)
const FROM_STUDENTS = invert(STUDENTS)
const FROM_CAREERS = invert(CAREERS)
const FROM_SETUP = invert(SETUP)
const FROM_BILLING = invert(BILLING)
const FROM_BUILDER = invert(BUILDER)
const FROM_REPORT = invert(REPORT)
const FROM_GRADUATE = invert(GRADUATE)
const FROM_ACCOUNT = invert(ACCOUNT)

function slug(map: Record<string, string>, key: string | undefined, fallback: string) {
  return map[key || fallback] ?? map[fallback]
}

export function urlFor(snap: DemoSnap) {
  const { route } = snap
  if (route === "home") return "/"
  if (route === "analytics") {
    const tab = snap.tabs.analytics || "dash"
    const lens = snap.mlens === "tef" || snap.mlens === "uni" ? snap.mlens : ""
    if (tab === "metrics" && snap.metric) {
      const query = snap.metric === "need" && lens ? `?lens=${lens}` : ""
      return `/analytics/metrics/${snap.metric}${query}`
    }
    const part = slug(ANALYTICS, tab, "dash")
    const path = part ? `/analytics/${part}` : "/analytics"
    const params = new URLSearchParams()
    if (tab === "dash" && snap.estate) params.set("state", snap.estate)
    if (tab === "metrics" && lens) params.set("lens", lens)
    const query = params.toString()
    return query ? `${path}?${query}` : path
  }
  if (route === "profiles") return snap.search ? `/profiles?q=${encodeURIComponent(snap.search)}` : "/profiles"
  if (route === "students") {
    const tab = snap.tabs.students || "lists"
    if (snap.listId && (tab === "lists" || tab === "profiles" || tab === "cohorts")) {
      if (snap.listId === "new") return "/students/lists/new"
      return LIST_PAGES.includes(snap.listPage || "") ? `/students/lists/${snap.listId}/${snap.listPage}` : `/students/lists/${snap.listId}`
    }
    if (tab === "lists" || tab === "profiles" || tab === "cohorts" || tab === "all") return "/students"
    const part = slug(STUDENTS, tab, "lists")
    return part ? `/students/${part}` : "/students"
  }
  if (route === "traffic-lights") return "/analytics/students"
  if (route === "outreach") return "/outreach"
  if (route === "survey-send") return "/outreach/send-survey"
  if (route === "rewards") return "/outreach/rewards"
  if (route === "goals") return "/goals"
  if (route === "campaigns") return "/campaigns"
  if (route === "send-campaign") {
    const id = snap.campaign || "dropin"
    const tab = snap.tabs.send || "canvas"
    if (tab === "report") return `/campaigns/${id}/report`
    if (tab.startsWith("audience:") && tab.length > 9) return `/campaigns/${id}/audience/${tab.slice(9)}`
    return `/campaigns/${id}`
  }
  if (route === "flows") {
    const tab = snap.tabs.flows || "list"
    return tab === "surveys" ? "/flows/surveys" : "/flows"
  }
  if (route === "survey-library") return "/flows/library"
  if (route === "survey-edit") {
    const tab = snap.tabs.lib === "preview" || snap.tabs.lib === "uses" ? `/${snap.tabs.lib}` : ""
    return snap.campaign ? `/flows/library/${snap.campaign}${tab}` : "/flows/library"
  }
  if (route === "flow-canvas") {
    const id = snap.campaign || "jisc-date"
    return `/flows/${id}`
  }
  if (route === "builder") {
    const id = snap.campaign || "c25"
    const part = slug(BUILDER, snap.tabs.builder, "flow")
    return part ? `/flows/surveys/${id}/builder/${part}` : `/flows/surveys/${id}/builder`
  }
  if (route === "campaign-report") {
    const id = snap.campaign || "c25"
    const part = slug(REPORT, snap.tabs.rep, "summary")
    return part ? `/flows/surveys/${id}/report/${part}` : `/flows/surveys/${id}/report`
  }
  if (route === "careers") {
    const tab = snap.tabs.careers || "overview"
    if (tab === "advisers" && snap.adviser) return `/careers/advisers/${snap.adviser}`
    if (tab === "phone" && snap.call) return `/careers/phone/${snap.call}`
    const part = slug(CAREERS, tab, "overview")
    return part ? `/careers/${part}` : "/careers"
  }
  if (route === "graduate") {
    const id = snap.grad || "amara"
    const part = slug(GRADUATE, snap.tabs.grad, "details")
    return part ? `/graduates/${id}/${part}` : `/graduates/${id}`
  }
  if (route === "inbox") return snap.ibk ? `/inbox/${snap.ibk}` : "/inbox"
  if (route === "hosted-page") return "/hosted-page"
  if (route === "notifications") return "/notifications"
  if (route === "support") return "/support"
  if (route === "setup") return `/settings/${slug(SETUP, snap.tabs.setup, "institution")}`
  if (route === "billing") return `/billing/${slug(BILLING, snap.tabs.billing, "overview")}`
  if (route === "account") {
    const part = slug(ACCOUNT, snap.acctTab, "profile")
    return part ? `/account/${part}` : "/account"
  }
  return "/"
}

export type DemoNav = {
  route: string
  tabs?: Record<string, string>
  grad?: string
  campaign?: string
  metric?: string | null
  call?: string
  ibk?: string
  acct?: string
  q?: string
  listId?: string | null
  listPage?: string | null
  adviser?: string | null
  estate?: string | null
  mlens?: "tef" | "uni" | "both"
}

export function decodePath(pathname: string, search = ""): DemoNav {
  const parts = pathname.split("/").filter(Boolean)
  const params = new URLSearchParams(search)
  const q = params.get("q") || undefined
  const campaign = params.get("campaign") || undefined
  if (parts.length === 0) return { route: "home", campaign }
  const [head, a, b, c] = parts
  if (head === "analytics" && a === "students") return { route: "traffic-lights" }
  if (head === "analytics") {
    const tab = FROM_ANALYTICS[a || ""] || "dash"
    const lens = params.get("lens")
    return { route: "analytics", tabs: { analytics: tab }, metric: tab === "metrics" ? b || null : null, campaign, estate: params.get("state"), mlens: lens === "tef" || lens === "uni" ? lens : "both" }
  }
  if (head === "profiles") return { route: "profiles", q }
  if (head === "students" && a === "cohorts") return { route: "students", tabs: { students: "lists" }, q }
  if (head === "students" && a === "lists" && b) {
    return { route: "students", tabs: { students: "lists" }, listId: b, listPage: b === "new" ? "edit" : LIST_PAGES.includes(c || "") ? c : "members", q }
  }
  if (head === "students") return { route: "students", tabs: { students: FROM_STUDENTS[a || ""] || "lists" }, q }
  if (head === "traffic-lights") return { route: "traffic-lights" }
  if (head === "outreach" && a === "send-survey") return { route: "survey-send" }
  if (head === "outreach" && a === "rewards") return { route: "rewards" }
  if (head === "outreach") return { route: "outreach" }
  if (head === "goals") return { route: "goals" }
  if (head === "graduates" && a) return { route: "graduate", grad: a, tabs: { grad: FROM_GRADUATE[b || ""] || "details" } }
  if (head === "flows" && a === "surveys" && b && c === "builder") {
    const step = parts[4]
    return { route: "builder", campaign: b, tabs: { builder: FROM_BUILDER[step || ""] || "guide" } }
  }
  if (head === "flows" && a === "surveys" && b && c === "report") {
    const tab = parts[4]
    return { route: "campaign-report", campaign: b, tabs: { rep: FROM_REPORT[tab || ""] || "summary" } }
  }
  if (head === "flows" && a === "surveys" && b) return { route: "builder", campaign: b, tabs: { builder: "guide" } }
  if (head === "flows" && a === "surveys") return { route: "flows", tabs: { flows: "surveys" } }
  if (head === "flows" && a === "library" && b) return { route: "survey-edit", campaign: b, tabs: { lib: c === "preview" || c === "uses" ? c : "questions" } }
  if (head === "flows" && a === "library") return { route: "survey-library" }
  if (head === "flows" && a) return { route: "flow-canvas", campaign: a }
  if (head === "flows") return { route: "flows", tabs: { flows: "list" } }
  if (head === "campaigns" && a && b === "builder") return { route: "builder", campaign: a, tabs: { builder: FROM_BUILDER[c || ""] || "guide" } }
  if (head === "campaigns" && a && b === "report") {
    if (["c25", "c24", "pgt", "nur", "draft-new"].includes(a)) return { route: "campaign-report", campaign: a, tabs: { rep: FROM_REPORT[c || ""] || "summary" } }
    return { route: "send-campaign", campaign: a, tabs: { send: "report" } }
  }
  if (head === "campaigns" && a && b === "audience" && c) return { route: "send-campaign", campaign: a, tabs: { send: `audience:${c}` } }
  if (head === "campaigns" && a) return { route: "send-campaign", campaign: a, tabs: { send: "canvas" } }
  if (head === "campaigns") return { route: "campaigns" }
  if (head === "careers" && a === "phone" && b) return { route: "careers", tabs: { careers: "phone" }, call: b }
  if (head === "careers" && a === "advisers") return { route: "careers", tabs: { careers: "advisers" }, adviser: b || null }
  if (head === "careers") return { route: "careers", tabs: { careers: FROM_CAREERS[a || ""] || "overview" } }
  if (head === "inbox" && a) return { route: "inbox", ibk: a }
  if (head === "inbox") return { route: "inbox" }
  if (head === "hosted-page") return { route: "hosted-page" }
  if (head === "notifications") return { route: "notifications" }
  if (head === "support") return { route: "support" }
  if (head === "settings") return { route: "setup", tabs: { setup: FROM_SETUP[a || "institution"] || "institution" } }
  if (head === "billing") return { route: "billing", tabs: { billing: FROM_BILLING[a || "overview"] || "overview" } }
  if (head === "account") return { route: "account", acct: FROM_ACCOUNT[a || ""] || "profile" }
  return { route: "home" }
}

const FEEDBACK_RECORD = /^\/settings\/feedback\/[0-9a-f-]{36}$/i

/** Leave a feedback record open while the prototype is still on the Feedback tab. */
export function preserveFeedbackRecord(pathname: string, nextUrl: string) {
  return nextUrl === "/settings/feedback" && FEEDBACK_RECORD.test(pathname)
}
