/* V15 Flow Survey platform split. Overlay only. Nothing here sends. */
ICON_PATHS.flows = '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8 7.2 10.6 16"/><path d="M16 7.2 13.4 16"/>';
const EXAMPLE_RATES = { asOf: "9 Nov 2026", hosted: [0, 0.02], whatsapp: [0.04, 0.08], email: [0.005, 0.015], sms: [0.03, 0.06] };
const gbp = n => "£" + Number(n).toFixed(2);
const SENDS = [
  { id: "dropin", name: "Recruitment agency drop-in", purpose: "Careers event", kind: "omnichannel", channel: "WhatsApp and email", status: "draft", start: "12 Jan 2027", end: "14 Jan 2027", audience: 260, delivered: 0, clicked: 0, failed: 0, opted: 0, listIds: ["l3"],
    paths: [
      { id: "nursing", name: "Nursing", audience: "BSc Nursing 2024/25", n: 118, dont: "Opted out or suppressed", messages: [
        { id: "n-wa", channel: "WhatsApp", title: "Drop-in invite", body: "Hi {first_name}, Bucks Careers is holding a recruitment-agency drop-in on 14 Jan. Reply YES if you would like a place.", date: "12 Jan 2027, 09:00" },
        { id: "n-em", channel: "Email", title: "Drop-in invite", subject: "A drop-in with recruitment agencies", body: "Hi {first_name},\n\nWe are holding a drop-in with recruitment agencies on 14 Jan. Reply to this email if you would like a place.\n\nBucks Careers", date: "12 Jan 2027, 09:00" }
      ]},
      { id: "business", name: "Business", audience: "BA Business", n: 142, dont: "Opted out or suppressed", messages: [
        { id: "b-wa", channel: "WhatsApp", title: "Drop-in invite", body: "Hi {first_name}, Bucks Careers is holding a recruitment-agency drop-in on 14 Jan. Reply YES if you would like a place.", date: "12 Jan 2027, 09:00" },
        { id: "b-em", channel: "Email", title: "Drop-in invite", subject: "A drop-in with recruitment agencies", body: "Hi {first_name},\n\nWe are holding a drop-in with recruitment agencies on 14 Jan. Reply to this email if you would like a place.\n\nBucks Careers", date: "12 Jan 2027, 09:00" }
      ]}
    ],
    followUps: [{ id: "fu1", when: "Not clicked", channel: "Email", title: "Reminder · not clicked", subject: "Still time to book the drop-in", body: "Hi {first_name},\n\nA reminder about the recruitment-agency drop-in on 14 Jan. Reply if you would like a place.\n\nBucks Careers", date: "13 Jan 2027, 10:00" }]
  },
  { id: "event-reminder", name: "Event reminder", purpose: "Careers event", kind: "single", channel: "Email", status: "draft", start: "13 Jan 2027", end: "13 Jan 2027", audience: 142, delivered: 0, clicked: 0, failed: 0, opted: 0, listIds: ["l3"],
    paths: [
      { id: "event", name: "Event reminder", audience: "BA Business", n: 142, dont: "Opted out or suppressed", messages: [
        { id: "er-em", channel: "Email", title: "Event reminder", subject: "Tomorrow's drop-in", body: "Hi {first_name},\n\nA reminder that the recruitment-agency drop-in is on 14 Jan. Reply if you would like a place.\n\nBucks Careers", date: "13 Jan 2027, 10:00" }
      ]}
    ],
    followUps: []
  }
];
const FLOWS = [
  { id: "jisc-date", name: "Jisc date approaching", trigger: "Jisc date approaching", channels: "WhatsApp, Email", status: "draft", updated: "9 Nov 2026", entered: 0, listIds: ["l1"],
    steps: [
      { id: "t", kind: "Trigger", title: "Jisc date approaching", body: "Verified window, 21 days before the Jisc survey opens" },
      { id: "w", kind: "Time delay", title: "Wait 2 days", body: "Quiet hours 21:00–08:00 Europe/London" },
      { id: "s", kind: "Split", title: "Has the check-in been completed?", body: "Yes ends. Otherwise continues." },
      { id: "start", kind: "Start Flow Survey", title: "Start Class of 2025 check-in", body: "Hands the graduate to the Flow Survey. The Flow Survey sends the invite and the survey link." },
      { id: "chase", kind: "Chase Flow Survey", title: "Chase if still not started", body: "The Flow Survey sends its own reminder. This flow does not include the survey link." },
      { id: "adv", kind: "Assign adviser", title: "Assign adviser if support is needed", body: "Uses the current allocation rules" },
      { id: "end", kind: "End", title: "End", body: "No further steps" }
    ]
  },
  { id: "clicked-noreply", name: "Campaign clicked, no reply", trigger: "Campaign clicked", channels: "Email", status: "draft", updated: "9 Nov 2026", entered: 0, listIds: ["l3"],
    steps: [
      { id: "t", kind: "Trigger", title: "Campaign clicked", body: "Recruitment agency drop-in" },
      { id: "w", kind: "Time delay", title: "Wait 1 day", body: "Quiet hours 21:00–08:00 Europe/London" },
      { id: "s", kind: "Split", title: "Did they reply?", body: "Yes ends. Otherwise continues." },
      { id: "em", kind: "Email", title: "Event reminder", body: "Hi {first_name}, a reminder about the drop-in on 14 Jan. Reply if you would like a place." },
      { id: "end", kind: "End", title: "End", body: "No further steps" }
    ]
  }
];
function sendById(id) { return SENDS.find(s => s.id === id) || SENDS[0]; }
function flowById(id) { return FLOWS.find(s => s.id === id) || FLOWS[0]; }
function sendMessages(s) { return s.paths.reduce((n, p) => n + p.messages.length, 0) + (s.followUps || []).length; }
function surveyCost(c) {
  const n = c.audience || 0;
  const ch = c.channel || "";
  let min = n * EXAMPLE_RATES.hosted[0], max = n * EXAMPLE_RATES.hosted[1];
  if (/whatsapp/i.test(ch)) { min += n * EXAMPLE_RATES.whatsapp[0]; max += n * EXAMPLE_RATES.whatsapp[1]; }
  if (/e-?mail/i.test(ch)) { min += n * EXAMPLE_RATES.email[0]; max += n * EXAMPLE_RATES.email[1]; }
  if (state.smsOn && /sms/i.test(ch)) { min += n * EXAMPLE_RATES.sms[0]; max += n * EXAMPLE_RATES.sms[1]; }
  return { min, max };
}
function costChip(c) {
  const cost = surveyCost(c);
  return `<div class="costchip" title="Example planning figures, ${EXAMPLE_RATES.asOf}"><b>${gbp(cost.min)}–${gbp(cost.max)}</b><span>Example cost · ${fmt(c.audience || 0)} graduates</span></div>`;
}
function sendCost(s) {
  const n = s.audience || 0;
  const msgs = sendMessages(s);
  const min = n * EXAMPLE_RATES.whatsapp[0] + n * EXAMPLE_RATES.email[0] * Math.max(1, msgs - s.paths.length);
  const max = n * EXAMPLE_RATES.whatsapp[1] + n * EXAMPLE_RATES.email[1] * Math.max(1, msgs - s.paths.length);
  return { min, max };
}
function ensureSurveyLinks() {
  if (typeof jState !== "function" || typeof jWalk !== "function") return;
  const j = jState();
  jWalk(j.steps, s => {
    if ((s.type === "whatsapp" || s.type === "email" || s.type === "sms") && s.body && !/\{survey_link\}|survey\.bucks\.ac\.uk/.test(s.body)) {
      s.body = String(s.body).replace(/\s*$/, "") + (s.type === "email" ? "\n\n" : " ") + "{survey_link} Reply STOP to opt out.";
    }
  });
}
function sendHasSurveyLink(s) {
  const texts = [];
  s.paths.forEach(p => p.messages.forEach(m => texts.push(m.body || "", m.subject || "")));
  (s.followUps || []).forEach(m => texts.push(m.body || "", m.subject || ""));
  return texts.some(t => /\{survey_link\}|survey\.bucks\.ac\.uk/.test(t));
}
function flowHasSurveyLink(f) {
  return (f.steps || []).some(s => /\{survey_link\}|survey\.bucks\.ac\.uk/.test(s.body || ""));
}

NAV_TOP.splice(NAV_TOP.findIndex(n => n[0] === "campaigns"), 0, ["flows", "flows", "Flows"]);
NAV_SUBS.flows = ["list", [["list", "Flows"], ["surveys", "Flow Survey"]]];
PARENT.builder = "flows";
PARENT["campaign-report"] = "flows";
PARENT["send-campaign"] = "campaigns";
PARENT["flow-canvas"] = "flows";
ROUTES.push("flows", "send-campaign", "flow-canvas");
PAGE_SECTION.flows = "Flows";
ASK_CTX.flows = "Flows";
ASK_CTX.builder = "Flow Survey";
ASK_CTX["campaign-report"] = "Flow Survey report";
ASK_CTX["send-campaign"] = "Campaign";
ASK_CTX["flow-canvas"] = "Flow";
ASK_CTX.campaigns = "Campaigns";

const __surveyListV15 = PAGES.campaigns;
function surveyListPage() {
  const p = __surveyListV15();
  p.head = p.head
    .replace(">Campaigns<", ">Flow Survey<")
    .replace("Create campaign", "Create Flow Survey")
    .replace('aria-label="Campaign view"', 'aria-label="Flow Survey view"');
  p.body = p.body
    .replace('placeholder="Search campaigns"', 'placeholder="Search Flow Surveys"')
    .replace('aria-label="Search campaigns"', 'aria-label="Search Flow Surveys"')
    .replace("<th>Campaign</th>", "<th>Flow Survey</th>")
    .replace("No campaigns match", "No Flow Surveys match")
    .replace("that campaign has not started", "that Flow Survey has not started")
    .replaceAll("All campaigns", "All Flow Surveys")
    .replaceAll("this campaign", "this Flow Survey")
    .replaceAll("that campaign", "that Flow Survey");
  return p;
}
PAGES.flows = () => curTab("flows", "list") === "surveys" ? surveyListPage() : flowListPage();

function sendStatus(s) { return cstat(s.status); }
function sendListPage() {
  const q = (state.sendQ || "").trim().toLowerCase();
  const rows = SENDS.filter(s => {
    if (q && !`${s.name} ${s.purpose} ${s.channel}`.toLowerCase().includes(q)) return false;
    if (state.sendPurpose && state.sendPurpose !== "all" && s.purpose !== state.sendPurpose) return false;
    if (state.sendStat && state.sendStat !== "all" && s.status !== state.sendStat) return false;
    if (state.sendChan && state.sendChan !== "all" && !String(s.channel).toLowerCase().includes(state.sendChan)) return false;
    return true;
  });
  const view = state.sendView === "cal"
    ? `<div class="rh-card"><div class="rh-card__body"><p class="rh-label-sm">January 2027 · example calendar</p>${rows.map(s => `<button type="button" class="rh-btn rh-btn--secondary" data-send="${s.id}">${esc(s.name)} · ${esc(s.start)}</button>`).join(" ")}</div></div>`
    : (rows.length ? `<div class="rh-table-wrap"><table class="rh-table"><thead><tr><th>Campaign</th><th>Purpose</th><th>Channels</th><th>Status</th><th>Window</th><th class="rh-num">Delivered</th><th class="rh-num">Clicked</th><th>Next</th></tr></thead><tbody>${rows.map(s => `<tr><td><button type="button" class="campgo campgo--name" data-send="${s.id}">${esc(s.name)}</button><div class="rh-label-sm">${esc(s.kind === "single" ? "Single message" : "Omnichannel")} · ${fmt(s.audience)} graduates</div></td><td>${esc(s.purpose)}</td><td>${esc(s.channel)}</td><td>${sendStatus(s)}</td><td class="rh-mono" style="font-size:12px">${esc(s.start)} – ${esc(s.end)}</td><td class="rh-num rh-mono">${fmt(s.delivered)}</td><td class="rh-num rh-mono">${fmt(s.clicked)}</td><td><button type="button" class="rh-btn rh-btn--primary rh-btn--sm" data-send="${s.id}" ${s.status === "draft" ? "" : "data-sendreport=1"}>${s.status === "draft" ? "Continue setup" : "Open report"}</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="rh-empty"><div style="font-weight:600">No campaigns match</div></div>`);
  return {
    head: head({ crumbs: [["Campaigns"]], title: "Campaigns", sub: "Draft → review → approve → live · selecting graduates never sends",
      actions: `<button class="rh-btn rh-btn--secondary" data-sendexport>${icon("download", 16)} Export all</button><div class="rh-seg" role="group" aria-label="Campaign view"><button type="button" class="rh-seg__opt" data-sendview="list" aria-pressed="${state.sendView !== "cal"}">${icon("list", 14)} List</button><button type="button" class="rh-seg__opt" data-sendview="cal" aria-pressed="${state.sendView === "cal"}">${icon("calendar", 14)} Calendar</button></div><button class="rh-btn rh-btn--primary" data-createsend>Create campaign</button>` }),
    body: `<div class="sendlist"><div class="rh-banner rh-banner--info"><span class="rh-banner__mark">i</span><div><strong>Campaigns send event and information messages.</strong> <span class="rh-muted">They never collect survey answers and never send the survey link. Outcome figures stay on Flow Survey.</span></div></div>
      <div class="sendfilters"><div class="rh-search"><input class="rh-input" id="sendQ" aria-label="Search campaigns" placeholder="Search campaigns" value="${esc(state.sendQ || "")}"></div>
        <select class="rh-select" id="sendPurposeF" aria-label="Filter purpose"><option value="all">All purposes</option><option ${state.sendPurpose === "Careers event" ? "selected" : ""}>Careers event</option><option ${state.sendPurpose === "Information" ? "selected" : ""}>Information</option><option ${state.sendPurpose === "Follow-up" ? "selected" : ""}>Follow-up</option></select>
        <select class="rh-select" id="sendStatF" aria-label="Filter status"><option value="all">All statuses</option><option value="draft" ${state.sendStat === "draft" ? "selected" : ""}>Draft</option><option value="review" ${state.sendStat === "review" ? "selected" : ""}>In review</option><option value="approved" ${state.sendStat === "approved" ? "selected" : ""}>Approved</option><option value="live" ${state.sendStat === "live" ? "selected" : ""}>Live</option></select>
        <select class="rh-select" id="sendChanF" aria-label="Filter channel"><option value="all">All channels</option><option value="whatsapp" ${state.sendChan === "whatsapp" ? "selected" : ""}>WhatsApp</option><option value="email" ${state.sendChan === "email" ? "selected" : ""}>Email</option></select></div>
      ${view}
      <p class="rh-label-sm">Starters: <button type="button" class="rh-link" data-send="dropin">Recruitment drop-in</button> · <button type="button" class="rh-link" data-send="event-reminder">Event reminder</button>. Example data. Nothing is sent from this list.</p></div>`
  };
}
PAGES.campaigns = sendListPage;

function sendCanvasPage() {
  const s = sendById(state.campaign);
  const tab = state.tabs.send || "canvas";
  if (tab === "report") return sendReportPage(s);
  const cost = sendCost(s);
  const paths = s.paths.map(p => `<article class="omni__path"><div class="split"><h3>${esc(p.name)}</h3><span class="rh-label-sm">${fmt(p.n)} unique</span></div><p class="rh-label-sm">Send to ${esc(p.audience)}. Don't send to ${esc(p.dont)}.</p>${p.messages.map(m => `<button type="button" class="omni__msg" data-sendmsg="${m.id}"><span class="rh-label-sm">${esc(m.channel)} · ${esc(m.date)}</span><b>${esc(m.title)}</b><span class="rh-label-sm">${esc((m.body || "").slice(0, 90))}</span></button>`).join("")}<div class="rh-row" style="gap:6px;flex-wrap:wrap"><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendmsgadd="${p.id}" data-sendchan="WhatsApp">WhatsApp</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendmsgadd="${p.id}" data-sendchan="Email">Email</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendmsgadd="${p.id}" data-sendchan="Branded page">Branded page</button>${state.smsOn ? `<button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendmsgadd="${p.id}" data-sendchan="SMS">SMS</button>` : ""}</div></article>`).join("");
  const follow = (s.followUps || []).map(m => `<button type="button" class="omni__msg omni__follow" data-sendmsg="${m.id}"><span class="rh-label-sm">Follow-up · ${esc(m.when)} · ${esc(m.channel)}</span><b>${esc(m.title)}</b></button>`).join("");
  const review = state.sendReview ? sendReviewHtml(s) : "";
  const selected = state.sendMsg ? findSendMsg(s, state.sendMsg) : null;
  return {
    head: head({ crumbs: [["Campaigns", "campaigns"], [esc(s.name)]], title: esc(s.name), meta: sendStatus(s), sub: `${esc(s.purpose)} · ${esc(s.channel)} · ${fmt(s.audience)} graduates`,
      actions: `${`<div class="costchip"><b>${gbp(cost.min)}–${gbp(cost.max)}</b><span>Example cost · planning figures, ${EXAMPLE_RATES.asOf}</span></div>`}<button class="rh-btn rh-btn--secondary" data-sendpreview>Preview</button><button class="rh-btn rh-btn--secondary" data-tab="send:report">Send report</button><button class="rh-btn rh-btn--primary" data-sendreview>Review</button>` }),
    body: `<div class="omni"><div class="rh-banner rh-banner--info"><span class="rh-banner__mark">i</span><div><strong>Purpose: ${esc(s.purpose)}.</strong> <span class="rh-muted">Send only where purpose, consent, suppression and quiet hours allow. This campaign never includes the survey link. SMS is ${state.smsOn ? "on" : "off"} for this university.</span></div></div>
      <div class="split"><p class="rh-label-sm">${s.paths.length} of 5 paths · ${sendMessages(s)} of 12 messages</p><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendpath ${s.paths.length >= 5 || s.kind === "single" ? "disabled" : ""}>Add path</button></div>
      <div class="omni__paths">${paths}</div>
      ${card("Follow-up", "Not clicked, clicked, delivered with read unknown, or custom", `${follow || `<p class="rh-label-sm">No follow-up yet.</p>`}<div class="rh-row" style="gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendfollow="Not clicked">Not clicked</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendfollow="Clicked">Clicked</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendfollow="Delivered, read unknown">Delivered, read unknown</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-sendfollow="Custom">Custom</button></div>`)}
      ${selected ? card("Message", "Live preview · example graduate · nothing is sent", `<p class="rh-label-sm">${esc(selected.channel)} · ${esc(selected.date)}</p><b>${esc(selected.title)}</b>${selected.subject ? `<p>${esc(selected.subject)}</p>` : ""}<p>${esc(selected.body)}</p><p class="rh-label-sm">Review: purpose, consent, suppression, quiet hours, template approval. No survey link.</p>`) : ""}
      ${review}</div>`
  };
}
function findSendMsg(s, id) {
  for (const p of s.paths) { const m = p.messages.find(x => x.id === id); if (m) return m; }
  return (s.followUps || []).find(x => x.id === id) || null;
}
function sendReviewHtml(s) {
  const checks = [
    [!!s.purpose, "Purpose is recorded"],
    [true, "Consent and suppression are checked before every send"],
    [true, "Quiet hours 21:00–08:00 Europe/London"],
    [true, "Templates stay in review until a person approves them"],
    [s.audience <= PLAN.listAllowance, `Unique count ${fmt(s.audience)} is within the example allowance of ${fmt(PLAN.listAllowance)}`],
    [true, `Example cost ${gbp(sendCost(s).min)}–${gbp(sendCost(s).max)} · planning figures, ${EXAMPLE_RATES.asOf}`],
    [!sendHasSurveyLink(s), "No survey link on any campaign message"]
  ];
  const fail = checks.some(c => !c[0]);
  const actions = s.status === "draft" ? `<button class="rh-btn rh-btn--primary" data-sendact="submit" ${fail ? "disabled" : ""}>Submit for review</button>`
    : s.status === "review" ? `<button class="rh-btn rh-btn--primary" data-sendact="approve">Approve</button>`
    : s.status === "approved" ? `<button class="rh-btn rh-btn--primary" data-sendact="schedule">Schedule</button>`
    : `<span class="rh-label-sm">This campaign is ${esc(s.status)}. Nothing is sent from Review.</span>`;
  return card("Review", "Approve, then Schedule. Each step asks for confirm. Demo send stays simulated.", `<ul class="checks">${checks.map(c => `<li class="checks__${c[0] ? "pass" : "fail"}"><span class="checks__ic">${c[0] ? icon("check", 14) : "!"}</span><div class="grow"><b>${c[1]}</b></div></li>`).join("")}</ul><div class="rh-row" style="margin-top:12px">${actions}</div>`);
}
function sendReportPage(s) {
  const tab = state.tabs.sendrep || "overview";
  const tabsHtml = `<div class="rh-tabs" role="tablist">${[["overview","Overview"],["recipients","Recipient activity"],["links","Link activity"],["deliver","Deliverability"]].map(([id, label]) => `<button class="rh-tab" role="tab" data-tab="sendrep:${id}" aria-selected="${tab === id}">${label}</button>`).join("")}</div>`;
  const body = tab === "overview"
    ? `<div class="g g-4">${[["Delivered", s.delivered, "messages"],["Clicked", s.clicked, "unique graduates"],["Failed", s.failed, "not delivered"],["Opted out", s.opted, "this campaign"]].map(k => `<div class="rh-card rh-stat"><span class="rh-stat__label">${k[0]}</span><div class="rh-stat__value">${fmt(k[1])}</div><div class="rh-stat__foot"><span>${k[2]}</span></div></div>`).join("")}</div><p class="rh-label-sm">This is a send report. It has no completion, no Jisc ready and no survey answers. Draft campaigns show zeros. Example data.</p>`
    : tab === "recipients" ? table(["Graduate","Path","Status"], [["Example Nursing graduate","Nursing","Not sent · draft"],["Example Business graduate","Business","Not sent · draft"]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`))
    : tab === "links" ? `<p class="rh-label-sm">No survey link is used. Event links would appear here after a simulated send. Nothing has been sent.</p>`
    : table(["Channel","#Sent","#Delivered","#Failed","#Opted out"], [["WhatsApp","0","0","0","0"],["Email","0","0","0","0"]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="rh-num rh-mono">${v}</td>`).join("")}</tr>`));
  return {
    head: head({ crumbs: [["Campaigns", "campaigns"], [esc(s.name)]], title: esc(s.name), meta: sendStatus(s), sub: "Send report · delivered, clicked, failed, opted out",
      actions: `<button class="rh-btn rh-btn--secondary" data-tab="send:canvas">Back to canvas</button>` }),
    body: tabsHtml + body
  };
}
PAGES["send-campaign"] = sendCanvasPage;

function flowListPage() {
  const q = (state.flowQ || "").trim().toLowerCase();
  const rows = FLOWS.filter(f => {
    if (q && !`${f.name} ${f.trigger} ${f.channels}`.toLowerCase().includes(q)) return false;
    if (state.flowStat && state.flowStat !== "all" && f.status !== state.flowStat) return false;
    if (state.flowTrig && state.flowTrig !== "all" && f.trigger !== state.flowTrig) return false;
    return true;
  });
  return {
    head: head({ crumbs: [["Flows"]], title: "Flows", sub: "Triggered sequences · a flow may start or chase a Flow Survey · nothing is sent from this list",
      actions: `<button class="rh-btn rh-btn--primary" data-createflow>Create flow</button>` }),
    body: `<div class="flowlist"><div class="sendfilters"><div class="rh-search"><input class="rh-input" id="flowQ" aria-label="Search flows" placeholder="Search flows" value="${esc(state.flowQ || "")}"></div>
        <select class="rh-select" id="flowStatF" aria-label="Filter status"><option value="all">All statuses</option><option value="draft" ${state.flowStat === "draft" ? "selected" : ""}>Draft</option><option value="review" ${state.flowStat === "review" ? "selected" : ""}>In review</option></select>
        <select class="rh-select" id="flowTrigF" aria-label="Filter trigger"><option value="all">All triggers</option><option ${state.flowTrig === "Jisc date approaching" ? "selected" : ""}>Jisc date approaching</option><option ${state.flowTrig === "Campaign clicked" ? "selected" : ""}>Campaign clicked</option><option ${state.flowTrig === "Added to a list" ? "selected" : ""}>Added to a list</option></select></div>
      <div class="rh-table-wrap"><table class="rh-table"><thead><tr><th>Flow</th><th>Trigger</th><th>Channels</th><th>Status</th><th>Last updated</th><th class="rh-num">Entered</th></tr></thead><tbody>${rows.map(f => `<tr><td><button type="button" class="campgo campgo--name" data-flow="${f.id}">${esc(f.name)}</button></td><td>${esc(f.trigger)}</td><td>${esc(f.channels)}</td><td>${cstat(f.status)}</td><td class="rh-mono">${esc(f.updated)}</td><td class="rh-num rh-mono">${fmt(f.entered)}</td></tr>`).join("")}</tbody></table></div>
      <p class="rh-label-sm">Starters: Jisc date approaching, and Campaign clicked, no reply. Example data.</p></div>`
  };
}
function flowCanvasPage() {
  const f = flowById(state.campaign);
  const sel = f.steps.find(s => s.id === state.flowSel) || f.steps[0];
  const actions = ["WhatsApp","Email","Branded page", state.smsOn ? "SMS" : null, "Phone-assist","Assign adviser","Internal alert","Recalculate support light","Time delay","Split","Start Flow Survey","Chase Flow Survey","End"].filter(Boolean);
  const zoom = state.flowZoom || 100;
  const alerts = f.steps.filter(s => /Draft step|Choose the list/.test(s.body || "")).length;
  const tree = f.steps.map((s, i) => `${i ? `<button type="button" class="rh-btn rh-btn--ghost rh-btn--sm" data-flowadd="${esc(state.flowPick || "Email")}" aria-label="Add a step here">+</button>` : ""}<button type="button" class="canvas3__node ${sel.id === s.id ? "is-on" : ""}" data-flowsel="${s.id}"><div class="canvas3__kind">${esc(s.kind)}</div><b>${esc(s.title)}</b><div class="rh-label-sm">${esc(s.body)}</div></button>`).join("");
  return {
    head: head({ crumbs: [["Flows", "flows"], [esc(f.name)]], title: esc(f.name), meta: cstat(f.status), sub: `${esc(f.trigger)} · filters rechecked before each step`,
      actions: `<button class="rh-btn rh-btn--secondary" data-flowalerts>Alerts · ${alerts}</button><button class="rh-btn rh-btn--secondary" data-flowhistory>History</button><button class="rh-btn rh-btn--secondary" data-flowpreview>Preview</button><button class="rh-btn rh-btn--secondary" data-flowstatus>Update status</button><button class="rh-btn rh-btn--primary" data-flowreview>Review</button>` }),
    body: `<div class="rh-banner rh-banner--info"><span class="rh-banner__mark">i</span><div><strong>This flow never sends the survey link.</strong> <span class="rh-muted">Start or Chase hands the graduate to the Flow Survey. The Flow Survey then sends its own invite, reminder and resume messages.</span></div></div>
      <div class="rh-row" style="gap:8px;margin-bottom:8px"><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-flowzoom="-10">Zoom out</button><button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-flowzoom="10">Zoom in</button><span class="rh-label-sm">${zoom}%</span><span class="rh-label-sm">Minimap · ${f.steps.length} steps</span></div>
      <div class="canvas3"><aside class="canvas3__col"><span class="rh-overline">Actions</span>${actions.map(a => `<button type="button" class="rh-btn rh-btn--secondary rh-btn--sm" data-flowpick="${esc(a)}" aria-pressed="${state.flowPick === a}">${esc(a)}</button>`).join("")}</aside>
      <div class="canvas3__tree" style="transform:scale(${zoom / 100});transform-origin:top center">${tree}</div>
      <aside class="canvas3__col"><span class="rh-overline">Settings</span><b>${esc(sel.title)}</b><p class="rh-label-sm">${esc(sel.body)}</p><p class="rh-label-sm">Filters: consent, opt-out, purpose, verified Jisc window.</p><div class="canvas3__mini">${f.steps.map(s => `<span class="${sel.id === s.id ? "is-on" : ""}">${esc(s.kind)}</span>`).join("")}</div>${state.flowReview ? flowReviewHtml(f) : ""}</aside></div>`
  };
}
function flowReviewHtml(f) {
  const checks = [[true, "Trigger is set"], [!flowHasSurveyLink(f), "No survey link on any flow message"], [true, "Start or Chase hands off to the Flow Survey"]];
  const actions = f.status === "draft" ? `<button class="rh-btn rh-btn--primary" data-flowact="submit">Submit for review</button>`
    : f.status === "review" ? `<button class="rh-btn rh-btn--primary" data-flowact="approve">Approve</button>`
    : f.status === "approved" ? `<button class="rh-btn rh-btn--primary" data-flowact="live">Go live</button>`
    : `<span class="rh-label-sm">Live stays on Review. Nothing is sent from this demo.</span>`;
  return `<div class="rh-stack" style="gap:8px;margin-top:8px"><b>Review</b>${checks.map(c => `<span class="rh-label-sm">${c[0] ? "Passed" : "Failed"} · ${c[1]}</span>`).join("")}${actions}</div>`;
}
PAGES["flow-canvas"] = flowCanvasPage;

const __builderV15 = PAGES.builder;
PAGES.builder = () => {
  ensureSurveyLinks();
  const c = CAMPAIGNS.find(x => x.id === state.campaign) || CAMPAIGNS[0];
  const p = __builderV15();
  p.head = (p.head || "")
    .replace('href="#campaigns"', 'href="#flows"')
    .replace(">Campaigns<", ">Flow Survey<")
    .replace('aria-label="Back to Campaigns"', 'aria-label="Back to Flow Survey"')
    .replace("Review and publish…", "Review and publish…");
  if (!p.head.includes("costchip")) p.head = p.head.replace('<div class="rh-row">', `<div class="rh-row">${costChip(c)}`);
  p.body = (p.body || "")
    .replace("Build your campaign in 6 steps", "Build your Flow Survey in 6 steps")
    .replace("Campaign name", "Flow Survey name")
    .replace("Name this campaign", "Name this Flow Survey")
    .replace("Ask RISE to draft the whole campaign", "Ask RISE to draft the whole Flow Survey")
    .replace('aria-label="Campaign steps"', 'aria-label="Flow Survey steps"');
  if (curTab("builder", "flow") === "flow" && (state.fmode || "questions") !== "questions") {
    p.body += `<div class="rh-banner rh-banner--info" style="margin-top:12px"><span class="rh-banner__mark">i</span><div><strong>Every survey message includes the survey link.</strong> <span class="rh-muted">A graduate can start on WhatsApp, continue on SMS or the branded page, and pick up at the next unanswered question.</span></div></div>
      <div class="ratebox rh-label-sm">Example rates, planning figures dated ${EXAMPLE_RATES.asOf}: hosted page ${gbp(EXAMPLE_RATES.hosted[0])}–${gbp(EXAMPLE_RATES.hosted[1])}, WhatsApp ${gbp(EXAMPLE_RATES.whatsapp[0])}–${gbp(EXAMPLE_RATES.whatsapp[1])}, email ${gbp(EXAMPLE_RATES.email[0])}–${gbp(EXAMPLE_RATES.email[1])}, SMS ${gbp(EXAMPLE_RATES.sms[0])}–${gbp(EXAMPLE_RATES.sms[1])} per graduate. £0.65 stays a planning allowance, not a tariff.</div>`;
  }
  return p;
};

const __reportV15 = PAGES["campaign-report"];
PAGES["campaign-report"] = () => {
  const p = __reportV15();
  p.head = (p.head || "").replace('href="#campaigns"', 'href="#flows"').replace(">Campaigns<", ">Flow Survey<").replace('aria-label="Back to Campaigns"', 'aria-label="Back to Flow Survey"');
  p.body = (p.body || "").replace("End-of-campaign report", "End-of-Flow-Survey report").replace("Recommended next campaign", "Recommended next Flow Survey").replace("Create it", "Create it");
  return p;
};

const __homeV15 = PAGES.home;
PAGES.home = PAGES.dashboard = () => {
  const p = __homeV15();
  p.body = (p.body || "")
    .replace("Campaigns in this window", "Flow Surveys in this window")
    .replace('<a class="rh-link" href="#campaigns">View all</a>', '<a class="rh-link" href="#flows" data-surveylist>View all</a>')
    .replace("same campaign day", "same Flow Survey day")
    .replace("<th>Campaign</th>", "<th>Flow Survey</th>");
  if (p.head) p.head = p.head.replace(">Campaign</span>", ">Flow Survey</span>").replace("All campaigns", "All Flow Surveys");
  return p;
};

const __analyticsV15 = PAGES.analytics;
PAGES.analytics = () => {
  const p = __analyticsV15();
  if (p.head) p.head = p.head.replace(">Campaign</span>", ">Flow Survey</span>").replace("All campaigns", "All Flow Surveys").replace("across campaigns", "across Flow Surveys");
  if (curTab("analytics", "dash") === "deliver") {
    p.body += `<p class="rh-label-sm">Deliverability can show send figures labelled by Flow Survey, Campaign or Flow. Outcome figures follow Flow Survey. Example data.</p>`;
  }
  if (curTab("analytics", "dash") === "dash") {
    p.body = (p.body || "").replace("Per-campaign summary", "Per-Flow-Survey summary").replace("<th>Campaign</th>", "<th>Flow Survey</th>");
  }
  return p;
};

const __goalsV15 = PAGES.goals;
PAGES.goals = () => {
  const p = __goalsV15();
  p.body = (p.body || "").replace("when you set up a campaign", "when you set up a Flow Survey").replace("All campaigns", "All Flow Surveys");
  return p;
};

const __gradV15 = PAGES.graduate;
PAGES.graduate = () => {
  const p = __gradV15();
  p.body = (p.body || "")
    .replace("<dt>Campaigns</dt>", "<dt>Flow Survey</dt>")
    .replace("this campaign", "this Flow Survey")
    .replace('aria-label="Campaign for this graduate"', 'aria-label="Flow Survey for this graduate"')
    .replace('<span class="rh-label-sm">Campaign</span>', '<span class="rh-label-sm">Flow Survey</span>')
    .replace(/(\d+) campaigns\b/g, "$1 Flow Surveys")
    .replace(/(\d+) campaign\b/g, "$1 Flow Survey");
  return p;
};

const __listFactsV15 = listFacts;
listFacts = l => {
  const f = __listFactsV15(l);
  f.sends = SENDS.filter(s => (s.listIds || []).includes(l.id));
  f.flows = FLOWS.filter(s => (s.listIds || []).includes(l.id));
  return f;
};
function usedInHtml(l) {
  const f = listFacts(l);
  const bits = [];
  (f.camps || []).forEach(c => bits.push(`<a href="#builder" data-campaign="${esc(c.id)}">${esc(c.name)}</a>`));
  (f.sends || []).forEach(s => bits.push(`<a href="#send-campaign" data-send="${esc(s.id)}">${esc(s.name)}</a>`));
  (f.flows || []).forEach(fl => bits.push(`<a href="#flow-canvas" data-flow="${esc(fl.id)}">${esc(fl.name)}</a>`));
  return bits.length ? bits.join(`<span class="rh-muted"> · </span>`) : `<span class="rh-muted">Not used yet</span>`;
}
const __listCampLinksV15 = listCampLinks;
listCampLinks = camps => {
  const survey = camps.length ? camps.map(c => `<a href="#builder" data-campaign="${c.id}">${esc(c.name)}</a>`).join(`<span class="rh-muted"> · </span>`) : "";
  return survey;
};
const __listsIndexV15 = listsIndexPage;
listsIndexPage = function () {
  const p = __listsIndexV15();
  p.body = (p.body || "").replaceAll("Used by", "Used in");
  LISTS.forEach(l => {
    const used = usedInHtml(l);
    const cardRe = new RegExp(`(data-openlist="${l.id}"[\\s\\S]*?<div class="listcard__camps">)[\\s\\S]*?(</div>)`);
    p.body = p.body.replace(cardRe, `$1${used}$2`);
    const rowRe = new RegExp(`(data-openlist="${l.id}">${esc(l.name)}</button>[\\s\\S]*?<div class="rh-label-sm">)(?:Used in [\\s\\S]*?|Not used yet)(</div></td>)`);
    p.body = p.body.replace(rowRe, `$1Used in ${used}$2`);
  });
  return p;
};
const __studentsV15 = PAGES.students;
PAGES.students = () => {
  const p = __studentsV15();
  if (state.listId) {
    const l = LISTS.find(x => x.id === state.listId);
    if (l) p.body += `<p class="rh-label-sm">Used in ${usedInHtml(l)}</p>`;
  } else if (p.body && p.body.includes("Used by")) {
    p.body = p.body.replaceAll("Used by", "Used in");
  }
  return p;
};

const __searchV15 = buildSearch;
buildSearch = raw => {
  const result = __searchV15(raw);
  const q = String(raw || "").trim().toLowerCase();
  (result.groups || []).forEach(g => {
    if (g.label === "Campaigns") g.label = "Flow Surveys";
    (g.items || []).forEach(item => { if (item.kind === "Campaign" && CAMPAIGNS.some(c => c.id === item.campaign)) item.kind = "Flow Survey"; });
  });
  if (!q) {
    const sc = (result.groups || []).find(g => g.label === "Shortcuts");
    if (sc) {
      sc.items.forEach(item => { if (item.campaign === "c25") { item.kind = "Flow Survey"; item.meta = "Live Flow Survey"; } });
      sc.items.unshift({ title: "Create Flow Survey", freshCampaign: true, route: "builder", campaign: "draft-new", tabs: { builder: "guide" }, kind: "Action" });
    }
    return result;
  }
  const sends = takeHits(q, SENDS.map(s => ({ title: s.name, meta: s.status, route: "send-campaign", campaign: s.id, kind: "Campaign", fields: [s.purpose, s.channel, s.status] })));
  const flows = takeHits(q, FLOWS.map(f => ({ title: f.name, meta: f.status, route: "flow-canvas", campaign: f.id, kind: "Flow", fields: [f.trigger, f.channels, f.status] })));
  if (sends.length) result.groups.push({ label: "Campaigns", items: sends });
  if (flows.length) result.groups.push({ label: "Flows", items: flows });
  return result;
};

const __mentionsV15 = mentionRows;
mentionRows = () => {
  MENTION_ROWS = null;
  const rows = __mentionsV15();
  rows.forEach(r => { if (r.kind === "Campaign") { r.kind = "Flow Survey"; r.group = "Flow Surveys"; } });
  SENDS.forEach(s => rows.push(remember({ id: "send:" + s.id, group: "Campaigns", kind: "Campaign", title: s.name, meta: `${s.status} · ${s.purpose}`, fields: [s.purpose, s.channel], campaign: s.id, route: "send-campaign", icon: "campaigns" })));
  FLOWS.forEach(f => rows.push(remember({ id: "flow:" + f.id, group: "Flows", kind: "Flow", title: f.name, meta: `${f.status} · ${f.trigger}`, fields: [f.trigger, f.channels], campaign: f.id, route: "flow-canvas", icon: "flows" })));
  MENTION_ROWS = rows;
  return rows;
};

const __renderNavV15 = renderNav;
renderNav = function (route) {
  if (route === "builder" || route === "campaign-report") { state.tabs.flows = "surveys"; state.navOpen = state.navOpen || {}; state.navOpen.flows = true; }
  if (route === "flow-canvas") { state.tabs.flows = "list"; state.navOpen = state.navOpen || {}; state.navOpen.flows = true; }
  __renderNavV15(route);
};

const __renderV15 = render;
render = function () {
  __renderV15();
  document.querySelectorAll(".campsel__lbl").forEach(el => { if (el.textContent === "Campaign") el.textContent = "Flow Survey"; });
  document.querySelectorAll("#campaignSel option").forEach(opt => { if (opt.value === "all") opt.textContent = "All Flow Surveys"; });
};

const __openCreateV15 = openCreate;
openCreate = function () {
  if (currentRoute() === "campaigns") { openSendCreate(); return; }
  state.tabs.flows = "surveys";
  __openCreateV15();
};
function blankDraftName() {
  const d = CAMPAIGNS.find(c => c.id === "draft-new");
  if (d && d.name === "Untitled campaign") d.name = "Untitled Flow Survey";
}
const __blankDraftV15 = blankDraft;
blankDraft = function () { const d = __blankDraftV15(); d.name = "Untitled Flow Survey"; return d; };

function openSendCreate() {
  const now = new Date();
  const def = `Campaign ${now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
  modal(`<div class="rh-modal__head"><h2>Create campaign</h2></div><div class="rh-modal__body rh-stack" style="gap:12px">
    <label class="rh-field"><span class="rh-field__label">Campaign name</span><input class="rh-input" id="sendName" value="${esc(def)}"></label>
    <label class="rh-field"><span class="rh-field__label">Purpose</span><select class="rh-select" id="sendPurpose"><option value="">Choose a purpose</option><option>Careers event</option><option>Information</option><option>Follow-up</option></select><span class="rh-field__help">Purpose is required. Send only where purpose, consent, suppression and quiet hours allow.</span></label>
    <div class="rh-field"><span class="rh-field__label">Type</span><div class="ctype" role="radiogroup"><button class="ctype__opt" role="radio" aria-checked="true" data-sendkind="omnichannel"><b>Omnichannel</b><span>Several paths, audiences and messages</span></button><button class="ctype__opt" role="radio" aria-checked="false" data-sendkind="single"><b>Single message</b><span>One path with one message</span></button></div></div>
    <p class="rh-label-sm">Starters stay on the list. This campaign never sends the survey link. Nothing is sent.</p>
    </div><div class="rh-modal__foot"><button class="rh-btn rh-btn--ghost" data-close>Cancel</button><button class="rh-btn rh-btn--primary" data-sendcreate>Continue</button></div>`, 560);
}

document.addEventListener("click", e => {
  const surveyList = e.target.closest("[data-surveylist]");
  if (surveyList) { state.tabs.flows = "surveys"; }
  const send = e.target.closest("[data-send]");
  if (send) { state.campaign = send.dataset.send; state.tabs.send = send.dataset.sendreport ? "report" : "canvas"; go("send-campaign"); return; }
  const flow = e.target.closest("[data-flow]");
  if (flow) { state.campaign = flow.dataset.flow; go("flow-canvas"); return; }
  if (e.target.closest("[data-createsend]")) { openSendCreate(); return; }
  const kind = e.target.closest("[data-sendkind]");
  if (kind) { document.querySelectorAll("[data-sendkind]").forEach(b => b.setAttribute("aria-checked", b === kind)); state.sendKind = kind.dataset.sendkind; return; }
  if (e.target.closest("[data-sendcreate]")) {
    const name = ($("#sendName") && $("#sendName").value.trim()) || "New campaign";
    const purpose = ($("#sendPurpose") && $("#sendPurpose").value) || "";
    if (!purpose) { toast("Choose a purpose", "error"); return; }
    const id = "send" + (SENDS.length + 1);
    const kindName = state.sendKind === "single" ? "single" : "omnichannel";
    SENDS.unshift({ id, name, purpose, kind: kindName, channel: "WhatsApp and email", status: "draft", start: "Not scheduled", end: "Not scheduled", audience: 0, delivered: 0, clicked: 0, failed: 0, opted: 0, listIds: [],
      paths: [{ id: "p1", name: "Path 1", audience: "Choose a list", n: 0, dont: "Opted out or suppressed", messages: [{ id: "m1", channel: "Email", title: "Message 1", subject: "A note from Bucks Careers", body: "Hi {first_name},\n\nA careers note from Bucks. Reply if you would like to talk.", date: "Not scheduled" }] }],
      followUps: [] });
    state.campaign = id; state.tabs.send = "canvas"; closeModal(); toast(`Draft “${name}” created. Nothing was sent.`); go("send-campaign"); return;
  }
  if (e.target.closest("[data-sendreview]")) { state.sendReview = true; render(); return; }
  const sendAct = e.target.closest("[data-sendact]");
  if (sendAct) {
    const s = sendById(state.campaign);
    const act = sendAct.dataset.sendact;
    const copy = { submit: "Submit this campaign for review? Nothing is sent.", approve: "Approve this campaign? Approval does not send.", schedule: "Schedule this campaign? This is a simulation. Graduates are not messaged." }[act];
    modal(`<div class="rh-modal__head"><h2>${act === "schedule" ? "Schedule" : act === "approve" ? "Approve" : "Submit for review"}</h2></div><div class="rh-modal__body">${copy}</div><div class="rh-modal__foot"><button class="rh-btn rh-btn--ghost" data-close>Cancel</button><button class="rh-btn rh-btn--primary" data-sendgo="${act}">Confirm</button></div>`, 480);
    return;
  }
  const sendGo = e.target.closest("[data-sendgo]");
  if (sendGo) {
    const s = sendById(state.campaign);
    if (sendGo.dataset.sendgo === "submit") s.status = "review";
    if (sendGo.dataset.sendgo === "approve") s.status = "approved";
    if (sendGo.dataset.sendgo === "schedule") s.status = "live";
    closeModal(); toast(sendGo.dataset.sendgo === "schedule" ? "Schedule simulated. No graduate was messaged." : "Saved. Nothing was sent."); render(); return;
  }
  if (e.target.closest("[data-sendpreview]")) { modal(`<div class="rh-modal__head"><h2>Preview</h2></div><div class="rh-modal__body"><p>Example graduate. Nothing is sent. This campaign has no survey link.</p><p>${esc(sendById(state.campaign).paths[0].messages[0].body)}</p></div><div class="rh-modal__foot"><button class="rh-btn rh-btn--primary" data-close>Done</button></div>`, 480); return; }
  if (e.target.closest("[data-sendpath]")) { const s = sendById(state.campaign); if (s.paths.length >= 5) { toast("A campaign can have up to 5 paths", "error"); return; } s.paths.push({ id: "p" + (s.paths.length + 1), name: "Path " + (s.paths.length + 1), audience: "Choose a list", n: 0, dont: "Opted out or suppressed", messages: [] }); render(); return; }
  const sendMsg = e.target.closest("[data-sendmsg]");
  if (sendMsg) { state.sendMsg = sendMsg.dataset.sendmsg; render(); return; }
  const sendAdd = e.target.closest("[data-sendmsgadd]");
  if (sendAdd) {
    const s = sendById(state.campaign);
    if (sendMessages(s) >= 12) { toast("A campaign can have up to 12 messages", "error"); return; }
    const path = s.paths.find(p => p.id === sendAdd.dataset.sendmsgadd);
    const channel = sendAdd.dataset.sendchan;
    if (channel === "SMS" && !state.smsOn) { toast("SMS is off for this university", "error"); return; }
    if (path) path.messages.push({ id: "m" + Date.now(), channel, title: channel + " message", subject: channel === "Email" ? "A note from Bucks Careers" : "", body: "Hi {first_name},\n\nA careers note from Bucks. Reply if you would like to talk.", date: "Not scheduled" });
    render(); return;
  }
  const sendFollow = e.target.closest("[data-sendfollow]");
  if (sendFollow) {
    const s = sendById(state.campaign);
    if (sendMessages(s) >= 12) { toast("A campaign can have up to 12 messages", "error"); return; }
    s.followUps = s.followUps || [];
    s.followUps.push({ id: "fu" + Date.now(), when: sendFollow.dataset.sendfollow, channel: "Email", title: "Follow-up · " + sendFollow.dataset.sendfollow, subject: "A follow-up from Bucks Careers", body: "Hi {first_name},\n\nA follow-up from Bucks Careers. Reply if you would like to talk.", date: "Not scheduled" });
    render(); return;
  }
  if (e.target.closest("[data-sendexport]")) { toast("Export queued. Downloads are off in this preview."); return; }
  const sendView = e.target.closest("[data-sendview]");
  if (sendView) { state.sendView = sendView.dataset.sendview; render(); return; }
  if (e.target.closest("[data-createflow]")) {
    modal(`<div class="rh-modal__head"><h2>Create flow</h2></div><div class="rh-modal__body rh-stack" style="gap:10px"><p>Start from blank, or use a starter. Nothing is sent.</p><button type="button" class="rh-btn rh-btn--secondary" data-flowstarter="blank">Blank flow</button><button type="button" class="rh-btn rh-btn--secondary" data-flow="jisc-date">Jisc date approaching</button><button type="button" class="rh-btn rh-btn--secondary" data-flow="clicked-noreply">Campaign clicked, no reply</button></div><div class="rh-modal__foot"><button class="rh-btn rh-btn--ghost" data-close>Cancel</button></div>`, 480);
    return;
  }
  if (e.target.closest("[data-flowstarter]")) {
    const id = "flow" + (FLOWS.length + 1);
    FLOWS.unshift({ id, name: "Untitled flow", trigger: "Added to a list", channels: "Email", status: "draft", updated: "9 Nov 2026", entered: 0, listIds: [], steps: [{ id: "t", kind: "Trigger", title: "Added to a list", body: "Choose the list" }, { id: "end", kind: "End", title: "End", body: "No further steps" }] });
    state.campaign = id; closeModal(); go("flow-canvas"); return;
  }
  const flowSel = e.target.closest("[data-flowsel]");
  if (flowSel) { state.flowSel = flowSel.dataset.flowsel; render(); return; }
  if (e.target.closest("[data-flowreview]")) { state.flowReview = true; render(); return; }
  if (e.target.closest("[data-flowpreview]")) { modal(`<div class="rh-modal__head"><h2>Preview</h2></div><div class="rh-modal__body">Walks one named example graduate through the path they would take. Nothing is sent. This flow does not include the survey link.</div><div class="rh-modal__foot"><button class="rh-btn rh-btn--primary" data-close>Done</button></div>`, 480); return; }
  if (e.target.closest("[data-flowstatus]")) { toast("Update status can submit for review. Live stays on Review."); return; }
  if (e.target.closest("[data-flowalerts]")) { toast("Alerts jump to an unfinished step. Nothing is sent."); return; }
  if (e.target.closest("[data-flowhistory]")) { modal(`<div class="rh-modal__head"><h2>History</h2></div><div class="rh-modal__body"><p>Euan M · 9 Nov 2026 · Draft saved. Nothing was sent.</p></div><div class="rh-modal__foot"><button class="rh-btn rh-btn--primary" data-close>Done</button></div>`, 480); return; }
  const flowZoom = e.target.closest("[data-flowzoom]");
  if (flowZoom) { state.flowZoom = Math.max(70, Math.min(130, (state.flowZoom || 100) + Number(flowZoom.dataset.flowzoom))); render(); return; }
  const flowPick = e.target.closest("[data-flowpick]");
  if (flowPick) { state.flowPick = flowPick.dataset.flowpick; render(); return; }
  const flowAdd = e.target.closest("[data-flowadd]");
  if (flowAdd) {
    const f = flowById(state.campaign);
    const kind = flowAdd.dataset.flowadd === "+" ? (state.flowPick || "Email") : flowAdd.dataset.flowadd;
    if (kind === "SMS" && !state.smsOn) { toast("SMS is off for this university", "error"); return; }
    f.steps.splice(f.steps.length - 1, 0, { id: "n" + f.steps.length, kind, title: kind, body: kind === "Start Flow Survey" || kind === "Chase Flow Survey" ? "Hands the graduate to the Flow Survey. The Flow Survey sends the survey link." : "Draft step. Nothing is sent." });
    render(); return;
  }
  const flowAct = e.target.closest("[data-flowact]");
  if (flowAct) {
    const f = flowById(state.campaign);
    const act = flowAct.dataset.flowact;
    modal(`<div class="rh-modal__head"><h2>${act === "live" ? "Go live" : act === "approve" ? "Approve" : "Submit for review"}</h2></div><div class="rh-modal__body">This is a simulation. Nothing is sent. The flow never includes the survey link.</div><div class="rh-modal__foot"><button class="rh-btn rh-btn--ghost" data-close>Cancel</button><button class="rh-btn rh-btn--primary" data-flowgo="${act}">Confirm</button></div>`, 480);
    return;
  }
  const flowGo = e.target.closest("[data-flowgo]");
  if (flowGo) {
    const f = flowById(state.campaign);
    if (flowGo.dataset.flowgo === "submit") f.status = "review";
    if (flowGo.dataset.flowgo === "approve") f.status = "approved";
    if (flowGo.dataset.flowgo === "live") f.status = "live";
    closeModal(); toast("Saved. Nothing was sent."); render(); return;
  }
  const navFlows = e.target.closest("[data-navopen='flows']");
  if (navFlows && !e.target.closest("[data-navsub]")) state.tabs.flows = "list";
});
document.addEventListener("input", e => {
  if (e.target.id === "sendQ") { state.sendQ = e.target.value; rerenderKeepFocus("sendQ"); }
  if (e.target.id === "flowQ") { state.flowQ = e.target.value; rerenderKeepFocus("flowQ"); }
});
document.addEventListener("change", e => {
  if (e.target.id === "sendPurposeF") { state.sendPurpose = e.target.value; render(); }
  if (e.target.id === "sendStatF") { state.sendStat = e.target.value; render(); }
  if (e.target.id === "sendChanF") { state.sendChan = e.target.value; render(); }
  if (e.target.id === "flowStatF") { state.flowStat = e.target.value; render(); }
  if (e.target.id === "flowTrigF") { state.flowTrig = e.target.value; render(); }
});
document.addEventListener("click", e => {
  const tab = e.target.closest("[data-tab]");
  if (!tab) return;
  const [key] = (tab.dataset.tab || "").split(":");
  if (key === "send" || key === "sendrep") { e.preventDefault(); const [, id] = tab.dataset.tab.split(":"); if (key === "send") state.tabs.send = id; else state.tabs.sendrep = id; render(); }
});
