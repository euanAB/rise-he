/**
 * Synthetic example data for the Bucks demo workspace.
 * Cohort totals follow the portal-v2 example. The profile rows are a labelled sample.
 * Nothing here is Buckinghamshire New University performance.
 */

export type Rag = "red" | "amber" | "green" | "none"
export type BufferState = "overdue" | "risk" | "track" | "done" | "verify"
export type Engagement = "full" | "partial" | "clicked" | "read" | "delivered" | "failed"

export type Graduate = {
  id: string
  name: string
  sid: string
  email: string
  phone: string
  course: string
  subject: string
  school: string
  faculty: string
  month: string
  rag: Rag
  uni: Rag
  league: Rag
  buffer: BufferState
  days: number | null
  engagement: Engagement
  adviser: string
  last: string
  consent: string
  suppressed: boolean
  reason: string
  next: string
  completion: number
  activity: string
  answers: { n: string; question: string; answer: string; via: string }[]
}

export const AS_OF = "Mon 9 Nov 2026, 09:00"
export const COHORT_SIZE = 1800

export const COHORT = {
  invited: 1800,
  completed: 842,
  inProgress: 213,
  needSupport: 365,
  red: 127,
  amber: 238,
  green: 477,
  notAnswered: 958,
  bufferAtRisk: 64,
  contactable: 1742,
  suppressed: 58,
  jiscReady: 318,
  messagesSent: 3914,
}

/** League-table support counts from portal-v2 LEAGUE_RAG. Same 842 answered graduates. */
export const LEAGUE_STANDING = {
  red: 98,
  amber: 271,
  green: 473,
} as const

export const COMPLETION_SPLIT = [
  { label: "Fully completed", n: COHORT.completed },
  { label: "Part-way", n: COHORT.inProgress },
  { label: "Not started", n: COHORT.invited - COHORT.completed - COHORT.inProgress },
]

export const KPIS = [
  { label: "Progression", value: 71.4, delta: 3.1, n: 842, note: "Highly skilled work or further study" },
  { label: "Skills use", value: 64.2, delta: -1.8, n: 811, note: "Strongly agree or agree" },
  { label: "Future-plan fit", value: 68.9, delta: 0.6, n: 820, note: "Strongly agree or agree" },
  { label: "Response rate", value: 46.8, delta: 5.2, n: 1800, note: "Fully completed of invited" },
]

export const ENGAGEMENT_STATES = [
  { key: "failed" as const, state: "Not sent / failed", n: 36, tone: "destructive" as const },
  { key: "delivered" as const, state: "Delivered, read unknown", n: 312, tone: "warning" as const },
  { key: "read" as const, state: "Read, not clicked", n: 241, tone: "muted" as const },
  { key: "clicked" as const, state: "Clicked, not started", n: 156, tone: "teal" as const },
  { key: "partial" as const, state: "Partially completed", n: 213, tone: "info" as const },
  { key: "full" as const, state: "Fully completed", n: 842, tone: "navy" as const },
]

export function engagementByKey(value: string | null | undefined): Engagement | null {
  const found = ENGAGEMENT_STATES.find((item) => item.key === value)
  return found ? found.key : null
}

export const FUNNEL = [
  { label: "Sent", n: 1764 },
  { label: "Delivered", n: 1730 },
  { label: "Read", n: 1418 },
  { label: "Clicked", n: 1211 },
  { label: "Started", n: 1055 },
  { label: "Completed", n: 842 },
]

export const DAILY = [
  { day: "1", current: 12, prior: 8 },
  { day: "5", current: 190, prior: 130 },
  { day: "10", current: 372, prior: 260 },
  { day: "15", current: 520, prior: 356 },
  { day: "20", current: 660, prior: 446 },
  { day: "25", current: 779, prior: 522 },
  { day: "30", current: 842, prior: 580 },
]

export const SUBJECTS = [
  { subject: "Nursing", value: 88.1, n: 118 },
  { subject: "Policing", value: 79.4, n: 97 },
  { subject: "Business", value: 72.6, n: 142 },
  { subject: "Computing", value: 70.2, n: 84 },
  { subject: "Marketing", value: 61.5, n: 96 },
  { subject: "Film & TV", value: 54.3, n: 58 },
  { subject: "Music", value: 49.0, n: 41 },
]

export const YOY = [
  { year: "2023", progression: 66.2, skills: 61.0, fit: 65.1 },
  { year: "2024", progression: 68.3, skills: 66.0, fit: 68.3 },
  { year: "2025", progression: 71.4, skills: 64.2, fit: 68.9 },
]

export const OFS_BENCHMARK = 68

export const OBJECTIVES = [
  { id: "o1", name: "Graduates in highly skilled work or further study", now: "71.4%", target: "≥ 70%", rag: "green" as Rag, owner: "PVC Education", feeds: "TEF student outcomes" },
  { id: "o2", name: "Graduates using what they learned", now: "64.2%", target: "≥ 70%", rag: "amber" as Rag, owner: "Dean of Learning", feeds: "Curriculum review" },
  { id: "o3", name: "Still looking for work at 15 months", now: "17.0%", target: "≤ 12%", rag: "red" as Rag, owner: "Head of Careers", feeds: "Careers KPI" },
  { id: "o4", name: "Graduates earning £27k or more", now: "47.0%", target: "≥ 45%", rag: "green" as Rag, owner: "Planning", feeds: "Graduate earnings narrative" },
  { id: "o5", name: "Life satisfaction of 7 or more", now: "66.0%", target: "≥ 70%", rag: "amber" as Rag, owner: "Student Wellbeing", feeds: "Access and participation plan" },
  { id: "o6", name: "Check-in response rate", now: "46.8%", target: "≥ 60%", rag: "red" as Rag, owner: "Data team", feeds: "TEF evidence quality" },
]

/** Flow Surveys. Same check-in ids, names, audiences, statuses and figures as the previous campaign list. */
export const FLOW_SURVEYS = [
  { id: "c25", name: "Class of 2025 · 15-month check-in", cohort: "2024/25 graduates", channel: "WhatsApp first, then email", status: "Live", start: "20 Oct 2026", end: "18 Dec 2026", audience: 1800, completed: 842, partial: 213, jiscReady: 318 },
  { id: "c24", name: "Class of 2024 · follow-up", cohort: "2023/24 graduates", channel: "Email only", status: "Completed", start: "6 Jan 2026", end: "27 Feb 2026", audience: 1540, completed: 911, partial: 0, jiscReady: 602 },
  { id: "pgt", name: "PGT 2025 · pilot", cohort: "PGT 2024/25", channel: "WhatsApp + branded page", status: "In review", start: "12 Jan 2027", end: "5 Mar 2027", audience: 320, completed: 0, partial: 0, jiscReady: 0 },
  { id: "nur", name: "Nursing · non-completer nudge", cohort: "BSc Nursing 2024/25", channel: "WhatsApp", status: "Draft", start: "Not scheduled", end: "Not scheduled", audience: 118, completed: 0, partial: 0, jiscReady: 0 },
]

/** @deprecated Use FLOW_SURVEYS. Kept so older screens still resolve the four check-ins. */
export const CAMPAIGNS = FLOW_SURVEYS

/** Server-side mirror of the example campaigns in docs/design/portal-v2.html (V16). Counts are example data. */
export const SEND_CAMPAIGNS = [
  {
    id: "dropin",
    name: "Recruitment agency drop-in",
    purpose: "Careers event",
    kind: "Omnichannel",
    channel: "WhatsApp, Email",
    status: "Draft",
    start: "12 Jan 2027",
    end: "14 Jan 2027",
    audience: 468,
    delivered: 0,
    clicked: 0,
    paths: [
      { name: "Nursing", audience: "2024/25 UG graduates · Nursing", n: 194 },
      { name: "Business", audience: "2024/25 UG graduates · Business", n: 274 },
    ],
    followUp: "Not clicked · reminder on 14 Jan",
  },
  {
    id: "event-reminder",
    name: "Event reminder",
    purpose: "Careers event",
    kind: "Single message",
    channel: "Email",
    status: "Draft",
    start: "13 Jan 2027",
    end: "13 Jan 2027",
    audience: 274,
    delivered: 0,
    clicked: 0,
    paths: [{ name: "Business graduates", audience: "2024/25 UG graduates · Business", n: 274 }],
    followUp: "None",
  },
  {
    id: "schemes",
    name: "Graduate scheme deadlines",
    purpose: "Information",
    kind: "Single message",
    channel: "Email",
    status: "Scheduled",
    start: "24 Nov 2026",
    end: "24 Nov 2026",
    audience: 696,
    delivered: 0,
    clicked: 0,
    paths: [{ name: "Business, Computing and Marketing", audience: "2024/25 UG graduates · Business, Computing, Marketing", n: 696 }],
    followUp: "None",
  },
  {
    id: "jobs-fair",
    name: "Autumn graduate jobs fair",
    purpose: "Careers event",
    kind: "Omnichannel",
    channel: "WhatsApp, Email",
    status: "Sent",
    start: "13 Oct 2026",
    end: "15 Oct 2026",
    audience: 1739,
    delivered: 2827,
    clicked: 618,
    paths: [
      { name: "Can get WhatsApp", audience: "2024/25 UG graduates · WhatsApp consent", n: 1593 },
      { name: "Email only", audience: "2024/25 UG graduates · email only", n: 146 },
    ],
    followUp: "Not clicked · WhatsApp reminder on 15 Oct",
  },
]

export const FLOWS = [
  {
    id: "jisc-date",
    name: "Jisc date approaching",
    trigger: "Jisc date approaching",
    channels: "WhatsApp, Email",
    status: "Draft",
    updated: "9 Nov 2026",
    entered: 0,
  },
  {
    id: "clicked-noreply",
    name: "Campaign clicked, no reply",
    trigger: "Campaign clicked",
    channels: "Email",
    status: "Draft",
    updated: "9 Nov 2026",
    entered: 0,
  },
]

export const SURVEY_IDS = FLOW_SURVEYS.map((survey) => survey.id)

export const ADVISERS = [
  { name: "Jas Patel", initials: "JP", caseload: 31, capacity: 40, subjects: "Business, Marketing", calls: 14, messages: 22 },
  { name: "Sinead Byrne", initials: "SB", caseload: 27, capacity: 35, subjects: "Creative arts", calls: 11, messages: 9 },
  { name: "Marcus Lee", initials: "ML", caseload: 22, capacity: 35, subjects: "Health, Policing", calls: 8, messages: 16 },
  { name: "Euan M", initials: "EM", caseload: 23, capacity: 25, subjects: "Phone-assist queue", calls: 6, messages: 4 },
]

const SCHOOLS: Record<string, [string, string]> = {
  Marketing: ["School of Business & Law", "Faculty of Business, Law & Digital"],
  Business: ["School of Business & Law", "Faculty of Business, Law & Digital"],
  Computing: ["School of Computing & Engineering", "Faculty of Business, Law & Digital"],
  Policing: ["School of Law, Policing & Social Sciences", "Faculty of Health & Social Sciences"],
  Nursing: ["School of Health & Social Care", "Faculty of Health & Social Sciences"],
  "Film & TV": ["School of Creative & Cultural Industries", "Faculty of Arts & Creative Industries"],
  Music: ["School of Creative & Cultural Industries", "Faculty of Arts & Creative Industries"],
}

function person(partial: Omit<Graduate, "school" | "faculty" | "email" | "phone"> & { email?: string; phone?: string }): Graduate {
  const [school, faculty] = SCHOOLS[partial.subject]
  const slug = partial.name.toLowerCase().replace(/[^a-z]+/g, ".")
  return {
    ...partial,
    school,
    faculty,
    email: partial.email ?? `${slug}@bucks.example`,
    phone: partial.phone ?? "07700 900000",
  }
}

const employed = (via = "Branded page") => [
  { n: "01", question: "Main activity", answer: "Employed / self-employed", via },
  { n: "02", question: "Employment type", answer: "Full-time employment", via },
  { n: "03", question: "Job title and company", answer: "Staff Nurse, Stoke Mandeville Hospital", via },
  { n: "04", question: "Qualification required?", answer: "Level and subject required", via },
  { n: "05", question: "Salary band", answer: "£27k–30k", via },
  { n: "06", question: "Fits future plans", answer: "Agree", via },
  { n: "07", question: "Using what I learned", answer: "Strongly agree", via },
]

export const GRADUATES: Graduate[] = [
  person({ id: "amara", name: "Amara Okafor", sid: "22004417", phone: "07700 900101", course: "BA Marketing", subject: "Marketing", month: "Jul 2025", rag: "red", uni: "red", league: "red", buffer: "overdue", days: 12, engagement: "full", adviser: "Jas Patel", last: "8 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Looking for work · 2 rejections after interview", next: "Book an interview practice session", completion: 100, activity: "Looking for a job", answers: [
    { n: "01", question: "Main activity", answer: "Looking for a job", via: "WhatsApp" },
    { n: "02", question: "Jobs sought", answer: "Junior marketing roles in London", via: "WhatsApp" },
    { n: "03", question: "Had interviews", answer: "Yes", via: "WhatsApp" },
    { n: "04", question: "Blocker", answer: "Rejection following interview", via: "WhatsApp" },
    { n: "05", question: "Fits future plans", answer: "Disagree", via: "Branded page" },
    { n: "06", question: "Life satisfaction", answer: "4 / 10", via: "Branded page" },
  ] }),
  person({ id: "daniel", name: "Daniel Price", sid: "22003318", phone: "07700 900102", course: "BA Film & TV", subject: "Film & TV", month: "Jul 2025", rag: "red", uni: "amber", league: "amber", buffer: "risk", days: 19, engagement: "full", adviser: "Sinead Byrne", last: "6 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Plans don't fit current activity; asked for support", next: "Call about portfolio routes", completion: 100, activity: "Working on a portfolio", answers: [
    { n: "01", question: "Main activity", answer: "Working on a professional portfolio", via: "Branded page" },
    { n: "02", question: "Portfolio details", answer: "Short film in post-production", via: "Branded page" },
    { n: "03", question: "Fits future plans", answer: "Disagree", via: "Branded page" },
  ] }),
  person({ id: "hannah", name: "Hannah Kerr", sid: "22002904", phone: "07700 900103", course: "BSc Computing", subject: "Computing", month: "Jul 2025", rag: "amber", uni: "amber", league: "green", buffer: "overdue", days: 4, engagement: "full", adviser: "Unassigned", last: "—", consent: "Email only", suppressed: false, reason: "Employed, not using skills learned", next: "Send the graduate scheme list", completion: 100, activity: "Employed", answers: [
    { n: "01", question: "Main activity", answer: "Employed / self-employed", via: "Email link" },
    { n: "02", question: "Using what I learned", answer: "Disagree", via: "Email link" },
    { n: "03", question: "Salary band", answer: "£24k–27k", via: "Email link" },
  ] }),
  person({ id: "tom", name: "Tom Hughes", sid: "22003961", phone: "07700 900104", course: "BSc Policing", subject: "Policing", month: "Jun 2025", rag: "amber", uni: "green", league: "amber", buffer: "risk", days: 41, engagement: "partial", adviser: "Marcus Lee", last: "2 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Seeking promotion; asked for CV help", next: "Offer a CV review", completion: 74, activity: "Employed", answers: [
    { n: "01", question: "Main activity", answer: "Employed / self-employed", via: "WhatsApp" },
    { n: "02", question: "Seeking new job or promotion", answer: "Yes", via: "WhatsApp" },
    { n: "03", question: "Support wanted", answer: "CV review", via: "Phone" },
  ] }),
  person({ id: "priya", name: "Priya Nair", sid: "22002210", phone: "07700 900105", course: "BA Film & TV", subject: "Film & TV", month: "Jul 2025", rag: "amber", uni: "amber", league: "amber", buffer: "track", days: 88, engagement: "full", adviser: "Sinead Byrne", last: "30 Oct", consent: "WhatsApp · Email", suppressed: false, reason: "Portfolio work; plans don't fit activity", next: "Invite them to the creative careers event", completion: 100, activity: "Working on a portfolio", answers: [
    { n: "01", question: "Main activity", answer: "Working on a professional portfolio", via: "WhatsApp" },
    { n: "02", question: "Portfolio details", answer: "Freelance editing and a short film", via: "WhatsApp" },
  ] }),
  person({ id: "kofi", name: "Kofi Mensah", sid: "22001722", phone: "07700 900106", course: "BA Business", subject: "Business", month: "Jul 2025", rag: "red", uni: "red", league: "amber", buffer: "risk", days: 27, engagement: "full", adviser: "Jas Patel", last: "1 Nov", consent: "WhatsApp", suppressed: false, reason: "Looking for work; no interviews yet", next: "Book a CV and applications clinic", completion: 100, activity: "Looking for a job", answers: [
    { n: "01", question: "Main activity", answer: "Looking for a job", via: "Phone" },
    { n: "02", question: "Had interviews", answer: "No", via: "Phone" },
    { n: "03", question: "Jobs sought", answer: "Graduate business schemes", via: "Phone" },
  ] }),
  person({ id: "lewis", name: "Lewis Grant", sid: "22001187", phone: "07700 900107", course: "BSc Nursing", subject: "Nursing", month: "Jul 2025", rag: "green", uni: "green", league: "green", buffer: "done", days: 0, engagement: "full", adviser: "—", last: "—", consent: "WhatsApp · Email", suppressed: false, reason: "Full-time; qualification required", next: "No action — ready for the Jisc survey", completion: 100, activity: "Employed", answers: employed("WhatsApp") }),
  person({ id: "ella", name: "Ella Brooks", sid: "22004102", phone: "07700 900108", course: "BSc Nursing", subject: "Nursing", month: "Sep 2025", rag: "green", uni: "green", league: "green", buffer: "track", days: 102, engagement: "full", adviser: "—", last: "—", consent: "Email only", suppressed: false, reason: "Full-time; using skills learned", next: "No action — ready for the Jisc survey", completion: 100, activity: "Employed", answers: employed("Branded page") }),
  person({ id: "sofia", name: "Sofia Marin", sid: "22005502", phone: "07700 900109", course: "BA Music", subject: "Music", month: "Jul 2025", rag: "none", uni: "none", league: "none", buffer: "verify", days: null, engagement: "delivered", adviser: "Unassigned", last: "—", consent: "WhatsApp · Email", suppressed: false, reason: "No answer yet; Jisc window date not verified", next: "Check the Jisc window, then send a reminder", completion: 0, activity: "—", answers: [] }),
  person({ id: "ryan", name: "Ryan Doyle", sid: "22002655", phone: "07700 900110", course: "BA Business", subject: "Business", month: "Jul 2025", rag: "none", uni: "none", league: "none", buffer: "risk", days: 33, engagement: "clicked", adviser: "Jas Patel", last: "5 Nov", consent: "WhatsApp", suppressed: false, reason: "Clicked the link, has not started", next: "Finish the survey with them by phone", completion: 0, activity: "—", answers: [] }),
  person({ id: "mei", name: "Mei Chen", sid: "22003044", phone: "07700 900111", course: "BSc Computing", subject: "Computing", month: "Jul 2025", rag: "green", uni: "green", league: "green", buffer: "done", days: 0, engagement: "full", adviser: "—", last: "—", consent: "WhatsApp · Email", suppressed: false, reason: "In further study (MSc)", next: "No action — ready for the Jisc survey", completion: 100, activity: "In education", answers: [
    { n: "01", question: "Main activity", answer: "In education", via: "Branded page" },
    { n: "02", question: "Course", answer: "MSc Data Science, University of Reading", via: "Branded page" },
    { n: "03", question: "Fits future plans", answer: "Strongly agree", via: "Branded page" },
    { n: "04", question: "Life satisfaction", answer: "8 / 10", via: "Branded page" },
  ] }),
  person({ id: "joel", name: "Joel Adeyemi", sid: "22003590", phone: "07700 900112", course: "BSc Policing", subject: "Policing", month: "Jul 2025", rag: "amber", uni: "amber", league: "green", buffer: "track", days: 64, engagement: "partial", adviser: "Marcus Lee", last: "7 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Partial: stopped at the skills questions", next: "Call and carry on from the saved question", completion: 58, activity: "Employed", answers: [
    { n: "01", question: "Main activity", answer: "Employed / self-employed", via: "Branded page" },
    { n: "02", question: "Employment type", answer: "Full-time employment", via: "Branded page" },
    { n: "03", question: "Job title and company", answer: "Police staff investigator, Thames Valley", via: "Branded page" },
  ] }),
  person({ id: "grace", name: "Grace Walsh", sid: "22004871", phone: "07700 900113", course: "BA Marketing", subject: "Marketing", month: "Jul 2025", rag: "none", uni: "none", league: "none", buffer: "overdue", days: 9, engagement: "read", adviser: "Unassigned", last: "—", consent: "Suppressed", suppressed: true, reason: "Opted out of WhatsApp; email suppressed", next: "No messages — they opted out", completion: 0, activity: "—", answers: [] }),
  person({ id: "sam", name: "Sam Turner", sid: "22001934", phone: "07700 900114", course: "BA Music", subject: "Music", month: "Jul 2025", rag: "red", uni: "red", league: "red", buffer: "overdue", days: 6, engagement: "full", adviser: "Sinead Byrne", last: "3 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Other activity; life satisfaction 3/10", next: "Call within 48 hours, and keep wellbeing in mind", completion: 100, activity: "Other", answers: [
    { n: "01", question: "Main activity", answer: "Other (travel, caring, retired)", via: "WhatsApp" },
    { n: "02", question: "Current activity", answer: "Caring", via: "WhatsApp" },
    { n: "03", question: "Life satisfaction", answer: "3 / 10", via: "WhatsApp" },
  ] }),
  person({ id: "aisha", name: "Aisha Rahman", sid: "22006011", phone: "07700 900115", course: "BA Business", subject: "Business", month: "Jul 2025", rag: "green", uni: "green", league: "amber", buffer: "track", days: 70, engagement: "full", adviser: "Jas Patel", last: "4 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Graduate scheme; qualification gave an advantage", next: "Nothing else to do", completion: 100, activity: "Employed", answers: employed("Branded page").slice(0, 4) }),
  person({ id: "noah", name: "Noah Clarke", sid: "22006022", phone: "07700 900116", course: "BSc Computing", subject: "Computing", month: "Jul 2025", rag: "amber", uni: "red", league: "amber", buffer: "risk", days: 22, engagement: "partial", adviser: "Unassigned", last: "9 Nov", consent: "WhatsApp", suppressed: false, reason: "Looking for work after a short contract ended", next: "Assign an adviser, then give them a call", completion: 42, activity: "Looking for a job", answers: [
    { n: "01", question: "Main activity", answer: "Looking for a job", via: "WhatsApp" },
    { n: "02", question: "Had interviews", answer: "Yes", via: "WhatsApp" },
  ] }),
  person({ id: "freya", name: "Freya Holt", sid: "22006033", phone: "07700 900117", course: "BSc Nursing", subject: "Nursing", month: "Sep 2025", rag: "green", uni: "green", league: "green", buffer: "track", days: 96, engagement: "full", adviser: "Marcus Lee", last: "1 Nov", consent: "Email only", suppressed: false, reason: "Full-time; using skills learned", next: "No action — ready for the Jisc survey", completion: 100, activity: "Employed", answers: employed("Email link") }),
  person({ id: "omar", name: "Omar Farooq", sid: "22006044", phone: "07700 900118", course: "BSc Policing", subject: "Policing", month: "Jun 2025", rag: "amber", uni: "amber", league: "red", buffer: "overdue", days: 8, engagement: "clicked", adviser: "Marcus Lee", last: "8 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Opened the page, has not started", next: "WhatsApp reminder goes out in about 6 hours", completion: 0, activity: "—", answers: [] }),
  person({ id: "leah", name: "Leah Patel", sid: "22006055", phone: "07700 900119", course: "BA Marketing", subject: "Marketing", month: "Jul 2025", rag: "green", uni: "amber", league: "green", buffer: "done", days: 0, engagement: "full", adviser: "Jas Patel", last: "28 Oct", consent: "WhatsApp · Email", suppressed: false, reason: "Employed part-time; plans mostly fit", next: "Nothing else to do", completion: 100, activity: "Employed", answers: [
    { n: "01", question: "Main activity", answer: "Employed / self-employed", via: "Branded page" },
    { n: "02", question: "Employment type", answer: "Part-time employment", via: "Branded page" },
    { n: "03", question: "Fits future plans", answer: "Agree", via: "Branded page" },
  ] }),
  person({ id: "hugo", name: "Hugo Bennett", sid: "22006066", phone: "07700 900120", course: "BA Music", subject: "Music", month: "Jul 2025", rag: "red", uni: "amber", league: "red", buffer: "risk", days: 15, engagement: "full", adviser: "Sinead Byrne", last: "2 Nov", consent: "WhatsApp", suppressed: false, reason: "Portfolio work and low earnings", next: "Careers will call", completion: 100, activity: "Working on a portfolio", answers: [
    { n: "01", question: "Main activity", answer: "Working on a professional portfolio", via: "WhatsApp" },
    { n: "02", question: "Fits future plans", answer: "Neither agree nor disagree", via: "WhatsApp" },
  ] }),
  person({ id: "nina", name: "Nina Kowalski", sid: "22006077", phone: "07700 900121", course: "BA Film & TV", subject: "Film & TV", month: "Jul 2025", rag: "green", uni: "green", league: "amber", buffer: "track", days: 80, engagement: "full", adviser: "Sinead Byrne", last: "29 Oct", consent: "Email only", suppressed: false, reason: "In further study", next: "No action — ready for the Jisc survey", completion: 100, activity: "In education", answers: [
    { n: "01", question: "Main activity", answer: "In education", via: "Branded page" },
    { n: "02", question: "Course", answer: "MA Documentary, UAL", via: "Branded page" },
  ] }),
  person({ id: "callum", name: "Callum Wright", sid: "22006088", phone: "07700 900122", course: "BA Business", subject: "Business", month: "Jul 2025", rag: "none", uni: "none", league: "none", buffer: "risk", days: 29, engagement: "read", adviser: "Jas Patel", last: "6 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Read the invite; survey not opened", next: "Survey link goes out by SMS in about 4 hours", completion: 0, activity: "—", answers: [] }),
  person({ id: "yasmin", name: "Yasmin Ali", sid: "22006099", phone: "07700 900123", course: "BSc Nursing", subject: "Nursing", month: "Sep 2025", rag: "amber", uni: "green", league: "green", buffer: "track", days: 90, engagement: "partial", adviser: "Marcus Lee", last: "9 Nov", consent: "WhatsApp · Email", suppressed: false, reason: "Stopped after the salary question", next: "WhatsApp picks the survey up in about 3 hours", completion: 61, activity: "Employed", answers: employed("WhatsApp").slice(0, 3) }),
  person({ id: "owen", name: "Owen Blake", sid: "22006110", phone: "07700 900124", course: "BSc Computing", subject: "Computing", month: "Jul 2025", rag: "green", uni: "green", league: "green", buffer: "done", days: 0, engagement: "full", adviser: "—", last: "—", consent: "WhatsApp · Email", suppressed: false, reason: "Full-time software role; skills in use", next: "No action — ready for the Jisc survey", completion: 100, activity: "Employed", answers: [
    { n: "01", question: "Main activity", answer: "Employed / self-employed", via: "WhatsApp" },
    { n: "02", question: "Job title and company", answer: "Junior developer, Example Labs", via: "WhatsApp" },
    { n: "03", question: "Using what I learned", answer: "Agree", via: "WhatsApp" },
    { n: "04", question: "Salary band", answer: "£30k–33k", via: "WhatsApp" },
  ] }),
  person({ id: "idris", name: "Idris Cole", sid: "22006121", phone: "07700 900125", course: "BA Marketing", subject: "Marketing", month: "Jul 2025", rag: "none", uni: "none", league: "none", buffer: "risk", days: 18, engagement: "failed", adviser: "Unassigned", last: "—", consent: "WhatsApp · Email", suppressed: false, reason: "Example profile. The invite did not send; the number was not recognised", next: "Check the number, then send the invite again", completion: 0, activity: "—", answers: [] }),
]

export type Campaign = (typeof CAMPAIGNS)[number]

export function graduateById(id: string) {
  return GRADUATES.find((graduate) => graduate.id === id) ?? null
}

export function campaignById(id: string) {
  return FLOW_SURVEYS.find((campaign) => campaign.id === id) ?? null
}

export function sendCampaignById(id: string) {
  return SEND_CAMPAIGNS.find((campaign) => campaign.id === id) ?? null
}

export function flowById(id: string) {
  return FLOWS.find((flow) => flow.id === id) ?? null
}

export function campaignForBuilder(id: string): Campaign | null {
  const found = campaignById(id)
  if (found) return found
  if (id !== "draft-new") return null
  return {
    id,
    name: "Untitled Flow Survey",
    cohort: "Not chosen",
    channel: "WhatsApp first",
    status: "Draft",
    start: "Not scheduled",
    end: "Not scheduled",
    audience: 0,
    completed: 0,
    partial: 0,
    jiscReady: 0,
  }
}

export function metricById(id: string) {
  return METRICS.find((metric) => metric.id === id) ?? null
}

export function threadById(id: string) {
  return THREADS.find((thread) => thread.id === id) ?? null
}

export const PHONE_QUEUE = ["joel", "ryan", "yasmin"] as const

export function isJiscReady(graduate: Graduate) {
  return graduate.completion === 100 && graduate.rag === "green" && graduate.uni === "green" && graduate.buffer !== "verify" && !graduate.suppressed
}

export const COURSES = [...new Set(GRADUATES.map((graduate) => graduate.course))]

export const LISTS = [
  { id: "l1", name: "2024/25 UG graduates", members: 1800, kind: "Cohort", created: "3 Nov 2026", light: "amber" as Rag, progress: 47, ready: 318 },
  { id: "l2", name: "Nursing non-completers", members: 118, kind: "List", created: "7 Nov 2026", light: "amber" as Rag, progress: 35, ready: 22 },
  { id: "l3", name: "Creative careers event", members: 64, kind: "List", created: "18 Oct 2026", light: "green" as Rag, progress: 81, ready: 40 },
  { id: "l4", name: "Needs verification", members: 64, kind: "List", created: "3 Nov 2026", light: "red" as Rag, progress: 12, ready: 0 },
]

/** Example plan allowance. Not a signed price. */
export const LIST_ALLOWANCE = 2500

export function uniqueListCount(ids: string[]) {
  const chosen = LISTS.filter((list) => ids.includes(list.id))
  if (!chosen.length) return 0
  if (chosen.length === 1) return chosen[0].members
  return Math.min(COHORT_SIZE, chosen.reduce((sum, list) => sum + list.members, 0))
}

export const IMPORTS = [
  { when: "3 Nov 2026, 10:12", file: "Student records export.xlsx", method: "File import", source: "1,800", imported: "1,792", rejected: "8", status: "Completed" },
  { when: "3 Nov 2026, 09:58", file: "Student records export.xlsx", method: "Dry run", source: "1,800", imported: "—", rejected: "8", status: "Validated" },
  { when: "14 Oct 2026, 16:40", file: "Perlos legacy answers.csv", method: "File import (Perlos)", source: "2,214", imported: "2,190", rejected: "24", status: "Completed" },
]

export const DUPLICATES = [
  { a: "Kofi Mensah", aId: "22001722", b: "K. Mensah", bId: "22001722", match: "Same student ID", diff: "Email differs (personal vs university)" },
  { a: "Ella Brooks", aId: "22004102", b: "Ella Brooks-Hart", bId: "No student ID", match: "Name and date of birth", diff: "Second record has no student ID (Perlos import)" },
]

export const USERS = [
  { name: "Euan M", email: "euan.m@bucks.example", role: "University admin", status: "Active", seen: "Today, 08:41" },
  { name: "Jas Patel", email: "j.patel@bucks.example", role: "Careers team", status: "Active", seen: "Today, 09:02" },
  { name: "Sinead Byrne", email: "s.byrne@bucks.example", role: "Careers team", status: "Active", seen: "Yesterday" },
  { name: "Marcus Lee", email: "m.lee@bucks.example", role: "Careers team", status: "Active", seen: "6 Nov" },
  { name: "Priti Shah", email: "p.shah@bucks.example", role: "Data team", status: "Locked", seen: "4 Aug (96 days)" },
  { name: "Alex Rowe", email: "a.rowe@bucks.example", role: "Data team", status: "Invited", seen: "Invite expires 12 Nov" },
  { name: "Chris Hall", email: "c.hall@bucks.example", role: "Billing", status: "Deactivated", seen: "—" },
]

export const COHORTS = [
  { name: "2024/25 UG graduates", n: "1,800", window: "1 Apr 2027", verified: "1,736 verified", buffer: "3 months", lead: "14 days", duration: "59 days", start: "20 Oct 2026", end: "18 Dec 2026" },
  { name: "PGT 2024/25", n: "320", window: "1 Mar 2027", verified: "Needs verification", buffer: "4 months", lead: "14 days", duration: "50 days", start: "12 Jan 2027", end: "5 Mar 2027" },
  { name: "BSc Nursing 2024/25", n: "118", window: "1 Mar 2027", verified: "118 verified", buffer: "3 months", lead: "10 days", duration: "30 days", start: "Not scheduled", end: "Not scheduled" },
]

export const AUDIT = [
  { when: "9 Nov, 09:02", who: "Jas Patel", what: "Logged a call", detail: "Amara Okafor · no answer", tone: "info" },
  { when: "8 Nov, 17:30", who: "RISE system", what: "Campaign reminder", detail: "Partial-completion nudge to 186 graduates", tone: "success" },
  { when: "8 Nov, 14:20", who: "Jas Patel", what: "Phone-assisted answers", detail: "Kofi Mensah · 6 questions · careers phone", tone: "success" },
  { when: "7 Nov, 11:05", who: "Euan M", what: "Approved campaign", detail: "Class of 2025 · 15-month check-in v3", tone: "success" },
  { when: "5 Nov, 16:12", who: "RISE system", what: "Inactivity lock", detail: "Priti Shah · 90 days without sign-in · sessions revoked", tone: "danger" },
  { when: "3 Nov, 10:12", who: "Euan M", what: "Import", detail: "Student records export.xlsx · 1,792 imported · 8 rejected", tone: "info" },
  { when: "2 Nov, 11:40", who: "Euan M", what: "Changed outreach buffer", detail: "2024/25 UG graduates · 4 months → 3 months", tone: "warning" },
  { when: "28 Oct, 15:40", who: "Euan M", what: "Saved campaign draft", detail: "v2 superseded · resume message updated", tone: "info" },
]

export const INVOICES = [
  { id: "INV-2026-011", date: "1 Nov 2026", description: "Annual subscription · RISE HE Standard (example)", net: "£20,000.00", vat: "£4,000.00", status: "Due 1 Dec" },
  { id: "INV-2025-011", date: "1 Nov 2025", description: "Annual subscription · RISE HE Standard (example)", net: "£20,000.00", vat: "£4,000.00", status: "Paid" },
]

export const NOTIFICATIONS = [
  { id: "n1", title: "Sam Turner moved to red", body: "Life satisfaction 3/10. Sinead Byrne is the adviser.", when: "Today, 08:12", tone: "red" as Rag, read: false },
  { id: "n2", title: "12 cases are still unassigned", body: "No workload rule matched. They are in the team queue.", when: "Today, 07:40", tone: "amber" as Rag, read: false },
  { id: "n3", title: "64 graduates need a verified Jisc window", body: "They are held back from the schedule until a person confirms the date.", when: "Yesterday", tone: "amber" as Rag, read: false },
  { id: "n4", title: "Import finished", body: "Student records export.xlsx · 1,792 imported · 8 rejected.", when: "3 Nov", tone: "green" as Rag, read: true },
  { id: "n5", title: "Priti Shah was locked", body: "90 days without a sign-in. An admin can unlock the account. The lock itself stays on.", when: "5 Nov", tone: "red" as Rag, read: true },
  { id: "n6", title: "PGT 2025 pilot is waiting for review", body: "Score 86/100. Nothing has been sent.", when: "6 Nov", tone: "none" as Rag, read: true },
]

export type ThreadMessage = { from: "us" | "them"; who: string; text: string; when: string }

export type Thread = {
  id: string
  graduateId: string
  channel: "WhatsApp" | "SMS" | "Email"
  unread: boolean
  owner: string
  window: string
  messages: ThreadMessage[]
}

/** Conversations from the last inbox in portal-v2.html. The 5,000-contact figure stays a cohort total; these six are the labelled sample. */
export const THREADS: Thread[] = [
  { id: "amara", graduateId: "amara", channel: "WhatsApp", unread: true, owner: "Jas Patel", window: "Open · closes in 14h", messages: [
    { from: "us", who: "Jas Patel", text: "Hi Amara, it's Jas from Bucks Careers. Sorry I missed you earlier. Could we book 20 minutes for interview practice this week?", when: "8 Nov, 14:25" },
    { from: "them", who: "Amara", text: "Hi Jas! Yes please, Thursday afternoon works best for me.", when: "Today, 08:12" },
  ] },
  { id: "sam", graduateId: "sam", channel: "WhatsApp", unread: true, owner: "Sinead Byrne", window: "Open · closes in 9h", messages: [
    { from: "us", who: "Sinead Byrne", text: "Hi Sam, thanks for your answers. Would a short call about part-time music teaching be useful? No pressure at all.", when: "3 Nov, 11:00" },
    { from: "them", who: "Sam", text: "Maybe. I'm caring for my mum most days so evenings are easier.", when: "Today, 07:48" },
  ] },
  { id: "joel", graduateId: "joel", channel: "SMS", unread: true, owner: "Euan M", window: "SMS", messages: [
    { from: "us", who: "Euan M", text: "Bucks Careers: Hi Joel, you're nearly done. Carry on from question 8. Reply STOP to opt out.", when: "8 Nov, 10:00" },
    { from: "them", who: "Joel", text: "Will do it tonight, sorry been on shifts.", when: "Yesterday, 22:31" },
  ] },
  { id: "kofi", graduateId: "kofi", channel: "Email", unread: false, owner: "Jas Patel", window: "Email", messages: [
    { from: "us", who: "Jas Patel", text: "Hi Kofi, here's the graduate scheme list we talked about, plus the CV clinic dates.", when: "6 Nov, 09:40" },
    { from: "them", who: "Kofi", text: "Thanks Jas, I've signed up for the 19th. Could you look at my CV before then?", when: "7 Nov, 18:05" },
    { from: "us", who: "Jas Patel", text: "Of course, send it over whenever you're ready.", when: "8 Nov, 09:02" },
  ] },
  { id: "priya", graduateId: "priya", channel: "WhatsApp", unread: true, owner: "Unassigned", window: "Open · closes in 18h", messages: [
    { from: "them", who: "Priya", text: "Hi, is the creative careers event still on? I can't see the link.", when: "Today, 09:01" },
  ] },
  { id: "ryan", graduateId: "ryan", channel: "WhatsApp", unread: false, owner: "Euan M", window: "Closed · template needed", messages: [
    { from: "us", who: "Euan M", text: "Hi Ryan, it's Euan from Bucks Careers. Happy to go through the check-in with you by phone if that's easier?", when: "5 Nov, 12:00" },
    { from: "them", who: "Ryan", text: "Yeah could do Friday?", when: "5 Nov, 18:44" },
    { from: "us", who: "Euan M", text: "Friday 11:00 booked. Speak then!", when: "6 Nov, 09:10" },
  ] },
]

export const TICKETS = [
  { id: "T-1042", subject: "WhatsApp template still in review", owner: "Euan M", status: "Waiting on RISE", updated: "8 Nov" },
  { id: "T-1038", subject: "Eight rows rejected on the student import", owner: "Data team", status: "Open", updated: "3 Nov" },
  { id: "T-1011", subject: "Custom domain certificate pending", owner: "Euan M", status: "In progress", updated: "28 Oct" },
]

export const SETUP_STEPS = [
  { title: "Import graduates", detail: "1,792 imported from your records export", done: true, href: "/students/upload" },
  { title: "Invite your team", detail: "5 colleagues, 1 invite waiting", done: true, href: "/settings/users" },
  { title: "Build your first Flow Survey", detail: "Class of 2025 · 15-month check-in is live", done: true, href: "/flows/surveys/c25/builder/flow" },
  { title: "Verify Jisc window dates", detail: "64 graduates still need a verified date", done: false, href: "/settings/cohorts" },
  { title: "Your branded page", detail: "Draft v4 waiting to be published", done: false, href: "/hosted-page" },
  { title: "Set up the workload flow", detail: "12 amber graduates match no rule", done: false, href: "/careers/flow" },
]

export const PICKUP = [
  { title: "Nursing · non-completer nudge", meta: "Flow Survey · 118 graduates", status: "Draft", when: "Started 7 Nov, 22:10", progress: 35, href: "/flows/surveys/nur/builder" },
  { title: "PGT 2025 · pilot", meta: "Flow Survey · 320 graduates", status: "In review", when: "Submitted 6 Nov, 16:02", progress: 80, href: "/flows/surveys/pgt/builder" },
  { title: "Phone-assist queue · 41 graduates", meta: "Careers · your queue", status: "Open", when: "Updated today, 09:02", progress: 48, href: "/careers/phone/joel" },
]

export const AGENDA = [
  { time: "09:30", title: "Call back Joel Adeyemi", detail: "Booked by Joel · finish the survey by phone", href: "/careers/phone/joel", action: "Call" },
  { time: "10:30", title: "Call Sam Turner", detail: "Wellbeing-aware call · life satisfaction 3/10", href: "/graduates/sam", action: "Call" },
  { time: "11:00", title: "42 automatic WhatsApp reminders", detail: "Part-way and unread invites", href: "/flows/surveys/c25/report", action: "Automatic" },
  { time: "12:00", title: "Reply to Kofi Mensah", detail: "Asked for a CV review before 19 Nov", href: "/inbox/kofi", action: "Reply" },
  { time: "14:00", title: "Rebook Amara Okafor", detail: "No answer on 8 Nov · she's free Thursday", href: "/graduates/amara", action: "Rebook" },
  { time: "15:30", title: "Team caseload review", detail: "Weekly · 15 minutes", href: "/careers/team", action: "Meet" },
  { time: "17:00", title: "18 branded page links by SMS", detail: "Read the invite, didn't open the survey · automatic", href: "/analytics/deliverability", action: "Automatic" },
]

export const FLOW_NODES = [
  { kind: "Trigger", title: "Campaign start", body: "Cohort: 2024/25 UG graduates · 1,800", live: false },
  { kind: "WhatsApp", title: "Invite · main activity", body: "Hi {first_name}, it's the Careers team…", live: true, stats: "1,764 delivered · 78.3% read · 312 read unknown" },
  { kind: "Wait", title: "Wait 3 days", body: "Quiet hours 21:00–08:00", live: false },
  { kind: "Split", title: "Has started the survey?", body: "Read status unknown counts as No", live: false },
  { kind: "WhatsApp", title: "Resume from the saved question", body: "Partial completers only", live: true, stats: "268 sent · 34.7% then completed" },
  { kind: "Email", title: "Reminder with survey link", body: "Not started after 3 days", live: true, stats: "702 sent · 9.8% completed" },
  { kind: "Careers", title: "Add to the phone-assist queue", body: "After a further 5 days", live: false },
]

export const REVIEW_GROUPS = [
  { name: "Consent and delivery", items: [
    { ok: true, text: "Consent and suppression are checked before every send" },
    { ok: true, text: "A repeat reminder inside 48 hours is blocked" },
    { ok: false, text: "64 graduates have no verified Jisc window date" },
  ] },
  { name: "WhatsApp", items: [
    { ok: true, text: "Messages outside the 24-hour window use an approved template" },
    { ok: true, text: "Reply button labels are 20 characters or fewer" },
    { ok: false, text: "The invite is 312 characters. Shorter openers get more replies." },
  ] },
  { name: "Survey", items: [
    { ok: true, text: "No loops or dead ends" },
    { ok: true, text: "About 16 questions are asked, from a catalogue of 46" },
    { ok: false, text: "Wording still needs HE specialist review before this can go live" },
  ] },
  { name: "Timing and access", items: [
    { ok: true, text: "Ends 18 Dec, before the example intervention deadline" },
    { ok: true, text: "Branded page contrast is 15.8:1" },
  ] },
]

export const VERSIONS = [
  { id: "v3", status: "Live", when: "7 Nov 2026, 11:05", who: "Euan M", note: "Added the phone-assist step after a 5-day wait. Buffer set to 3 months." },
  { id: "v2", status: "Superseded", when: "28 Oct 2026, 15:40", who: "Euan M", note: "Resume message offers WhatsApp from the saved question." },
  { id: "v1", status: "Superseded", when: "20 Oct 2026, 09:00", who: "Jas Patel", note: "First published version." },
]

/** Final metric catalogue from portal-v2.html (the last METRICS assignment). */
export const METRICS = [
  { id: "progression", group: "performance" as const, name: "Progression", value: "71.4%", delta: "+3.1 pts", rag: "green" as Rag, n: "842 / 842", note: "Highly skilled work or further study.", target: "OfS benchmark 68.0% (placeholder)", offLabel: "aren't yet in highly skilled work or further study" },
  { id: "skills", group: "performance" as const, name: "Skills use", value: "64.2%", delta: "−1.8 pts", rag: "amber" as Rag, n: "521 / 811", note: "Strongly agree or agree that they use what they learned.", target: "Target 65%", offLabel: "say they aren't using what they learned" },
  { id: "fit", group: "performance" as const, name: "Future-plan fit", value: "68.9%", delta: "+0.6 pts", rag: "green" as Rag, n: "565 / 820", note: "Strongly agree or agree that their activity fits their plans.", target: "Target 65%", offLabel: "say their activity doesn't fit their plans" },
  { id: "salary", group: "performance" as const, name: "Median salary band", value: "£27–30k", delta: "unchanged", rag: "amber" as Rag, n: "389 employed", note: "Employed graduates. The share earning £27k or more is 47%. Band only.", target: "Aim: half earning £27k+", offLabel: "earn under £27k" },
  { id: "response", group: "completion" as const, name: "Response rate", value: "46.8%", delta: "+5.2 pts", rag: "amber" as Rag, n: "842 / 1,800", note: "Fully completed of invited. Below the 50% target, with 39 days left in this example.", target: "Target 50%", offLabel: "haven't completed yet" },
  { id: "time", group: "completion" as const, name: "Median time to complete", value: "6m 40s", delta: "−0.4 min", rag: "green" as Rag, n: "842 completed", note: "Active time on the survey. Under the 8-minute target.", target: "Target: 60% within 8 min", offLabel: "took longer than 8 minutes" },
  { id: "need", group: "performance" as const, name: "Need support", value: "43.3%", delta: "−2.1 pts", rag: "red" as Rag, n: "365 / 842", note: "Red or amber of answered. Above the 40% threshold.", target: "Threshold 40%", offLabel: "are red or amber" },
]

export const BENCHMARKS = [
  { metric: "Progression", proxy: "71.4%", comparator: "68.0%", gap: "+3.4 pts" },
  { metric: "Skills use", proxy: "64.2%", comparator: "70.0%", gap: "−5.8 pts" },
  { metric: "Future-plan fit", proxy: "68.9%", comparator: "66.0%", gap: "+2.9 pts" },
]

export const DELIVERABILITY = [
  { channel: "WhatsApp", sent: "2,486", delivered: "2,410", failed: "76", read: "1,418 read · 312 unknown" },
  { channel: "Email", sent: "1,104", delivered: "1,086", failed: "18", read: "41.0% opened" },
  { channel: "SMS", sent: "324", delivered: "319", failed: "5", read: "Read receipts not used" },
]

export const SAVED_REPORTS = [
  { name: "Progression by school", owner: "Euan M", updated: "8 Nov" },
  { name: "Red graduates without an adviser", owner: "Jas Patel", updated: "6 Nov" },
  { name: "Nursing completion by route", owner: "Data team", updated: "3 Nov" },
]

export const RULES = [
  { when: "Subject is Nursing", then: "Marcus Lee", hits: "118 graduates" },
  { when: "Subject is Computing", then: "Unassigned queue", hits: "No adviser rule yet" },
  { when: "TEF light is red and subject is Business or Marketing", then: "Jas Patel", hits: "31 open cases" },
  { when: "Subject is Film & TV or Music", then: "Sinead Byrne", hits: "27 open cases" },
]

export const GUIDES = [
  { title: "Read a traffic light", detail: "A light is a support signal. It is not an official TEF grade or a league rank." },
  { title: "Check a campaign before it sends", detail: "Review score, consent, and the Jisc window. Approving is a separate step from drafting." },
  { title: "Finish a survey on the phone", detail: "Answers are stored as careers phone-assisted, with the adviser's name." },
  { title: "What a missing read receipt means", detail: "Unknown is not the same as unread, and it is never counted as opened." },
]

export function fmt(value: number) {
  return value.toLocaleString("en-GB")
}

export type StandingCounts = { red: number; amber: number; green: number }

export function standingFor(lens: "tef" | "uni"): StandingCounts {
  return lens === "uni" ? LEAGUE_STANDING : { red: COHORT.red, amber: COHORT.amber, green: COHORT.green }
}

export function needSupportOf(counts: StandingCounts) {
  const answered = counts.red + counts.amber + counts.green
  const n = counts.red + counts.amber
  const pct = (n / answered) * 100
  return { n, answered, pct, value: `${pct.toFixed(1)}%`, count: `${fmt(n)} / ${fmt(answered)}` }
}

export function sampleLine() {
  return `Showing ${GRADUATES.length} example profiles. Cohort totals above are example figures for 1,800 graduates, not a count of these rows.`
}
