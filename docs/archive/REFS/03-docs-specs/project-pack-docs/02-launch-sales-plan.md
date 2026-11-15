# Launch & Sales Plan — original launch plan

Source: https://cursor.com/canvas/store-57da569d-5971-43ac-92a9-ef74bb32db5a/277f3d44-78e5-4176-bcd5-80e65651a7a2

Read-only migration draft. Original Page remains unchanged. Source checked 8 November 2026. All dates Europe/London. This is planning, not recorded completion.

Launch a managed graduate-support and outcomes-insight service with a small secure product—not a complete Klaviyo, BI platform and CRM at once. The goal is £30,000 minimum annual contract value, with both clients contracted and ready for approved graduate communications by Friday 26 February 2027. Demos start Monday 18 January; that is not the live-launch deadline.


## 1. What to sell and to whom

| Package | Proposed inclusion | Boundary |
|---|---|---|
| Founding university partnership | £15,000 minimum, excluding VAT where applicable, for 12 months. Position £18,000 where the service justifies it; £15,000 buys the tightly capped founding scope, not an automatic discount. | Two founding partners only; no unlimited delivery or promised TEF/league-table improvement. |
| Cohort and access | One agreed graduating cohort, up to 1,500 invited graduates, one institutional tenant and five named staff users. | One agreed import schema; up to three import batches/refreshes during the year. Additional cohorts/users/complex mapping quoted separately. |
| Managed campaign | One approved six-pathway check-in survey; email invitation plus up to two reminders; one managed campaign window, up to 4,500 attempted emails total. | Email first. One template revision round. University supplies an eligible audience and approves content, purpose, timing and suppression. |
| Insights and support | Analyst dashboard with subject/cohort views, documented denominators, approved comparators, transparent support flags; basic adviser queue, contact notes and safe CSV export. | No claim that the operational progression proxy reproduces official OfS measures. University advisers deliver individual counselling and safeguarding responses. |
| Service | Kickoff/mapping session, two staff training sessions, campaign setup/QA, four quarterly review meetings and business-hours support. | 80 delivery hours per client/year, including onboarding: proposed planning cap. Agree response target of one working day, not a guaranteed resolution time or 24/7 cover. |
| Not in version one | No student-system integrations, full drag-and-drop automation parity, autonomous AI actions, call recording, native app, bespoke model or live WhatsApp channel. | Changes require a written scope, price and timetable; do not absorb custom integrations at the £15k floor. |

Sell the operational outcome: help analysts see which graduates need attention, give careers teams a manageable action queue, and preserve an auditable evidence trail. Do not sell a guaranteed award, rank, survey-response uplift or regulatory escape route.

- **University analyst / graduate-outcomes lead** — Primary product user and likely champion: validate definitions, subject views, exports and the current manual workload.
- **Head of careers / student success** — Operational sponsor and likely budget owner: confirm available adviser capacity, service need and the financial case. Verify who actually controls the budget.
- **Planning / quality / senior sponsor** — Support the institutional business case and interpretation; not a substitute for a named purchasing authority.
- **DPO, IT security, procurement and legal** — Approval stakeholders from discovery onwards. Confirm supplier onboarding, PO, contract, data-protection and security requirements for each institution.
Commercial route: an annual paid founding partnership with a limited live-validation stage and objective acceptance criteria. If a university insists on a separate pilot, propose a time-boxed paid pilot, for example £3,000 for four weeks, creditable against a subsequently signed £15,000 annual agreement. A pilot alone is not a £15,000 annual win. No open-ended free trial.


## 2. The owner-based launch calendar

| When | Milestone | Lead / evidence |
|---|---|---|
| 8–13 Nov 2026 | Choose the narrow offer and capacity envelope | Euan — One-page scope; named team hours; budget/runway; legal entity and contracting owner. |
| 16–20 Nov | Validate the buyer problem; freeze MVP | HE — 3–5 practitioner validation conversations through existing relationships; buyer map; agreed data dictionary and survey routes. Not the first outbound sales campaign. |
| 23 Nov–18 Dec | Build the secure core; prepare supplier evidence | Tech — Auth/roles, tenant isolation, imports, survey, email path, analyst view and basic careers queue; HE validates definitions. Euan assembles procurement pack by Fri 18 Dec. |
| 21 Dec–3 Jan | Protect the holiday buffer | Euan — No client-dependent approvals or promised delivery. Do not assume university staff availability. |
| 4–8 Jan 2027 | Start targeted university outreach | Euan — Preparation Mon 4 Jan; first personalised outreach from Tue 5 Jan as staff return. 40 named accounts; demos bookable from Mon 18 Jan. |
| 11–15 Jan | Demo readiness gate — Fri 15 Jan | Tech — Rehearsed synthetic demo; working core slice; honest feature labels; draft DPA/security pack; no real graduate data needed. Euan and HE sign off the sales story. |
| 18–29 Jan | Run discovery-led demos; qualify four proposals | Euan — Target six demos from Mon 18 Jan; proposals within two working days of qualified demos; budget owner, DPO/security and procurement route named. |
| 1–5 Feb | Remove commercial and approval blockers | Euan — Two preferred opportunities with scope, funding, decision date, PO route and outstanding security/DPO questions recorded; keep two alternatives warm. |
| 8–12 Feb | Contract target and production readiness gate | Tech — Aim for two annual contracts by Fri 12 Feb. Production evidence signed off by Tech, Euan and university approvers before any live import. Approvals are not assumed. |
| 15–19 Feb | Onboard two institutions, staggered | HE — Client A starts Mon 15 Feb; B Wed 17 Feb. Approved sample import, reconciliation, staff tests, adviser training and client campaign acceptance by Fri 19 Feb. |
| 22–26 Feb | Ready for approved graduate communications | HE — Final audience/suppression/template approval; named sender and escalation owner; dry run. Both clients ready by Fri 26 Feb, ahead of Sun 28 Feb. Actual send follows client instruction and cohort timing. |

Ownership assumption: Euan leads commercial work; the technical person owns engineering and operational security; the HE specialist owns methodology, survey content and client implementation. Each milestone has one lead, not one person doing everything. No meetings, reminders or outreach have been created by this plan.


## 3. Build the production minimum

> The current HTML is a demonstration, not a live student-data system. It contains synthetic data and simulated AI, with no production authentication, durable storage or backend. Hosting it on Plesk is fine for a clearly labelled demo; it does not make it safe to ingest live records or send graduate communications. Leave the demo separate from production.

- **Use a straightforward managed architecture** — One secure web application, one managed relational database, a background queue and an approved email/survey provider. Separate demo, staging and production. Choose vendors after reviewing institution requirements, costs, subprocessors, region and international transfers. UK-only hosting is not a blanket UK GDPR rule; contractual residency requirements still matter.
- **Make access and tenant boundaries real** — Managed authentication with MFA for staff; analyst/careers/admin roles; least privilege and export controls. Enforce the institution boundary server-side on every query, file, export and job. Test cross-tenant access denial. No shared staff logins; log access and changes without unnecessary personal-data payloads.
- **Build reliable imports before fancy integrations** — A university-approved CSV schema with a stable institution/graduate key; validated required fields and formats; mapping preview, deduplication, quarantine and reconciliation counts. Re-importing the same file must not create duplicate people or sends. Use secure upload/transfer—not personal inboxes or ad hoc spreadsheets.
- **Persist a versioned six-pathway survey** — Store survey version, branching, answer provenance and timestamps; validate every route and choice. The existing source has 46 questions plus start/end: 48 graph steps. Freeze one reviewed flow for the first live campaign; a production campaign designer is not required for the first two clients.
- **Keep communication controlled and email-first** — Approved sender domain and deliverability checks; preview and seed tests; explicit human audience/template approval; rate limits, idempotent queue jobs, retry limits, dead-letter handling and delivery logs. Respect approved contact preferences, opt-outs and suppression. Agree the lawful basis and any applicable electronic-marketing requirements; do not assume all alumni emails are permitted.
- **Deliver only the useful analyst and careers slice** — Subject/cohort filters, valid denominators and unknowns, versioned comparison metadata, transparent support reasons and CSV export. Careers queue needs ownership, due dates, reviewed notes and task status—not a full enterprise CRM. Reconcile dashboard counts against independent calculations.
- **Prove operability** — Encryption in transit and at rest, secrets management, patch/dependency controls, monitoring, error alerts, backup and a tested restore. Define incident contacts, processor-to-controller notification procedure, support coverage, recovery objectives and deletion/return process. Independently review security proportionate to institutional requirements; do not claim unearned certifications.
- **Defer risky extras** — Use deterministic summaries and human-reviewed note templates first. No personal data to an external AI model until purpose, necessity, contractual terms, retention, subprocessors and approval are documented. No autonomous contacting or decisions about access to support. Check responsive usability, keyboard navigation, readable charts and WCAG 2.2 AA against the client's accessibility requirements.
WhatsApp is a later, separately scoped channel: allow for business onboarding, approved templates, provider terms and valid opt-ins/contact permissions. Do not make the February launch depend on it. A client-approved managed survey service can reduce build scope, but it still needs an approved data flow and contract.


## 4. Readiness gates and two-client onboarding

| Gate | Evidence needed | Decision |
|---|---|---|
| Demo-ready · Fri 15 Jan | Repeatable 25-minute synthetic demo; all six routes tested; dashboard maths reconciled; simulated versus working features labelled; evidence pack v1; known limitations written down. | Euan + HE approve the story; Tech approves reliability. If not ready, narrow the walkthrough rather than claim missing functionality. |
| Production-ready · target Fri 12 Feb | Tenant/role/export denial tests; import and send idempotency; backup restore result; monitoring and incident drill; versioned methodology; accessibility review; approved security review and resolved material findings. | Tech signs technical evidence; Euan owns the release decision. No live import until global controls AND that client's approvals are complete. |
| Client-authorised · before live data | Signed contract/DPA and required PO; controller/processor roles; approved purpose/lawful basis/privacy notice; minimised schema; retention and deletion; DPIA screening and any required assessment/approval; approved subprocessors/transfers. | University's authorised owners approve; RISE records instructions. A sales signature alone is not permission to process everything. |
| Campaign-ready · by Fri 26 Feb | Audience totals reconciled; suppressions checked; sender/template/links tested; accessible survey; named adviser and escalation route; delivery runbook and final written client approval. | University authorises any actual send. Readiness by end February is the target; do not broadcast simply to hit a date. |

Proposed onboarding allowance: 24 hours per client, within the annual 80-hour cap—10 Tech, 10 HE and 4 Euan. Across both institutions that is 48 hours over the two-week window. Stagger A from 15 February and B from 17 February; reuse configuration and training, never data or credentials. Reserve client analyst/careers attendance and approval availability in the contract timetable.

- **Days 1–2: kickoff and approved sample** — HE confirms cohort, data dictionary, contacts, support capacity and campaign purpose. Tech validates an approved small import and reconciles accepted/rejected/duplicate records. Client acknowledges results.
- **Days 3–5: staff acceptance** — Test staff accounts and permissions, every survey route, opt-out/suppression, sample exports and queue ownership. HE trains the analyst and careers team; record defects and a named approver.
- **Days 6–10: launch preparation** — Resolve defects, load the approved audience, run seed tests and rehearse pause/retry/incident handling. Client signs the go/no-go checklist. Send only on the agreed authorised date.
Hard stop: if procurement, DPO approval, critical security testing or adviser capacity is missing, keep working with synthetic or appropriately approved non-personal data and move the live date. Never import first and sort out permission later.


## 5. Privacy, measures and honest claims

| Verified basis | Implementation decision |
|---|---|
| ICO: a controller–processor contract needs specified processing details and Article 28 terms; security includes appropriate measures, resilience, restoration and testing. | Assume university controller / RISE processor for the managed service, but have the DPO/legal reviewer confirm roles for every purpose. Include documented instructions, confidentiality, subprocessors, rights assistance, incidents/DPIAs, audit and deletion/return. RISE's own business-contact data may be a separate controller purpose. |
| ICO: a DPIA is required where processing is likely to result in high risk; unresolved high risk may require prior ICO consultation. | DPO-led screening before live data, especially for profiling, linked records or sensitive free text. Minimise fields; restrict notes; do not casually collect health/wellbeing details. Agree any additional conditions needed for special-category data. Obtain qualified review—not a self-declared GDPR badge. |
| ICO AI guidance: collect only data necessary for a specified purpose; responsibilities can differ by processing stage. | No external-model training on client records. Defer model features; keep human review and documented purpose, necessity, retention and subprocessors before adding them. Proposed retention starting point: contract-based access with an agreed short export/deletion window, e.g. 30 days after termination; backup expiry and minimal suppression retention require explicit client agreement. |
| OfS TEF dashboard, updated 5 Nov 2026: the displayed revised data supports a consultation; current regulatory student-outcomes data is separately available; another update is expected in 2027. | Maintain current versus proposed measures as separate versions. Skills/earnings consultation measures are not proof that revised TEF rules are final. Recheck official decisions before January demos and each live methodology release. |
| HESA/Jisc: Graduate Outcomes concerns activities about 15 months after completion; occupation classification is distinct from simply needing a qualification. | Keep the earlier careers check-in separate from the official survey. Verify SOC coding and all relevant activities. The demo's highly skilled work OR further-study proxy is not the complete official OfS progression algorithm, which includes other positive outcomes and specific population rules. |

HE specialist owns the metric dictionary: source URL, release/reference date, population, activity/census definition, inclusion/exclusion rules, valid n, missingness, suppression/uncertainty and benchmark comparability. No invented latest benchmark. Salary bands alone do not provide exact mean/median earnings; collect an approved numeric field or report clearly labelled estimates. Review subject, part-time, caring and earnings effects before using any support proxy.

Keep three things separate: official published provider results; a clearly labelled operational proxy; and individual support signals. A person's RAG is not their TEF result. The university must approve signal rules, human review and the support workflow. For CUG or another league table, verify its current methodology and licensing separately; never promise exact ranks. Do not use a proposed 10% recruitment reduction as an established sales fact or coach graduates to answer official surveys positively.


## 6. Win the first two accounts

- Named university accounts: 40 — Planning hypothesis; account-based, not 40 random contacts
- Two-way engaged accounts: 20 — 50% of named accounts
- Qualified discovery conversations: 10 — 50% of engaged accounts
- Completed demos: 6 — 60% of discoveries; from 18 January
- Qualified annual proposals: 4 — Two-thirds of demos
- Signed annual clients: 2 — 50% of proposals; £15k minimum each
This is backwards planning, not a market conversion benchmark or forecast. The 40-to-20 engagement assumption is demanding and needs warm introductions. If fewer than eight accounts have genuinely engaged by Friday 8 January, widen the researched list toward 60–80 accounts, improve the proposition and accept that February may slip. Do not compensate with indiscriminate volume.

1. Select two English HE design partners with an identifiable careers-support gap, usable data, adviser capacity, a funded owner and a workable approval route. Earlier institution names belong in a research queue—not a proven list of low-rated or high-risk providers.
2. Before Christmas: use existing relationships for problem validation, reference checks and public-provider research. Prepare, rather than launch, the first outbound university campaign. Build one-page account briefs using verified public facts; do not infer distress or a TEF award.
3. From 5 January: Euan runs a small personalised account-based campaign, prioritising warm introductions. HE supplies credibility and a useful methodological observation. Approach the analyst/champion and careers budget owner, then involve security/procurement early. Check the business-contact outreach/privacy/suppression process before sending.
4. Positioning: ‘See the people behind graduate-outcome percentages, prioritise support and keep a defensible evidence trail.’ Offer a discovery-led demo from 18 January. Avoid ‘AI will improve your TEF’ or fear-based regulatory claims.
5. Qualify before a proposal: problem and cost of the current process; named champion and budget authority; £15k+ funding; cohort size and data availability; adviser capacity; DPO/security/procurement route; decision date; implementation owner. An interested contact is a lead, not yet a qualified opportunity.
6. Close with a mutual action plan: agreed scope, objective acceptance tests, named approvers, PO/contract sequence and onboarding dates. Aim for four proposals by 29 January and two signatures by 12 February; keep two backup opportunities active. Never assume £15k bypasses procurement—each university has its own rules.
Weekly commercial scorecard, owned by Euan: researched accounts, warm introductions, two-way replies, qualified discoveries, demos booked/completed, proposals and contracted ACV; plus next action, decision owner, expected signature date, procurement stage and days blocked for each opportunity. Review win/loss reasons and capacity. Do not count email opens as engagement or a verbal yes as contracted revenue.


## 7. Demo and procurement evidence

| Minutes | Show | Proof / next question |
|---|---|---|
| 0–4 | Discover the present workflow | Who owns analysis, graduate contact and budget? Where is the manual handoff failing? Confirm cohort and adviser capacity. |
| 4–9 | University analyst overview → subject comparison | Show denominators, missing values, YoY and benchmark provenance. Use synthetic records; public provider facts only if source, release and population are verified. |
| 9–14 | Individual signal → practical careers action | Explain separate diagnostic lenses and unknowns; show the reason, owner and next task. A proxy is not an official award or a judgement about the graduate. |
| 14–19 | Six-pathway survey → approved campaign | Walk a paid-work route and a contrasting study/other route; show follow-ups and neutral official-survey messaging. Explain the managed email-first launch, not full automation parity. |
| 19–22 | Assistant and note review | Label the present assistant as simulated. Show human review before a proposed support task; distinguish demonstrable production features from roadmap items. |
| 22–28 | Commercial and approval path | Confirm the £15k minimum scope, decision date, security/DPO/procurement participants and a mutually owned next step. No live graduate data in a sales demo. |

- **Buyer pack · Euan** — One-page provider brief and business case, clear price/scope/assumptions, annual proposal, service description, acceptance/payment schedule, legal entity details, implementation plan and support policy.
- **Trust pack · Tech + qualified reviewer** — Architecture/data-flow diagram; security questionnaire answers and test evidence; draft DPA; subprocessor/hosting/transfer inventory; access/audit, retention/deletion, backup/incident and exit procedures. Quote professional legal/security work before promising it.
- **Evidence pack · HE** — Reviewed survey map, methodology dictionary, official/proposed/proxy distinction, benchmark source/release/population log, sample insight report and adviser workflow. No fake references, logos or client case studies.
- **Website and demo · Euan + Tech** — A focused problem/solution page, transparent demo labels, service scope, real team credentials, contact route and demos available from 18 January. A suitable .co.uk or .com is sufficient; do not wait for .ac.uk. No domain purchase or site publication has been performed here.
Acceptance measures should be controllable: import reconciliation, correct permissions and calculations, all agreed survey paths passing, staff trained, suppressions tested, approved campaign configured and insight/support handoff delivered. Track response coverage and support follow-through as learning measures, not guaranteed performance or pressure to secure favourable survey answers.


## 8. Money and delivery capacity

| Measure | Two-client interpretation |
|---|---|
| Annual contract value | 2 × £15,000 = £30,000 minimum annual booked value, only when enforceable annual agreements are signed. At £18,000 each, the equivalent is £36,000. Neither is cash in the bank or profit. |
| Recurring versus one-off | Treat the annual managed service as the contracted recurring offer; renewal is not guaranteed. Standard onboarding is included, not an extra fee counted twice. Separately quoted custom setup/integration is one-off revenue, not additional recurring ACV. |
| Proposed payment structure | Ask for 50% on contract/kickoff and 50% on agreed campaign-readiness acceptance: £7,500 + £7,500 per client, or £15,000 + £15,000 across two. Subject to university PO and payment terms; agree acceptance and delay treatment in writing. |
| Cash timing | A February signature/invoice can result in March or later payment. Budget for delivery before receipts; never assume the £30k is collected by end February. Accounting revenue recognition follows the service and contract, not simply the invoice date. |
| VAT | Quote excluding VAT where applicable. If standard-rated at 20% and VAT-registered, £30,000 net becomes £36,000 gross invoices; £6,000 VAT is not revenue. Accountant to confirm registration, treatment and timing; university status does not automatically exempt this supplier service. |

Illustrative annual direct-delivery economics below use invented planning allowances, not salaries, vendor quotes or approved budgets. Replace them with actual loaded rates, provider pricing and delivery logs before accepting the package.

| Per client / year | Capped case | Scope-creep case |
|---|---|---|
| Annual fee, excluding VAT | £15,000 | £15,000 |
| Delivery labour allowance | 80 hours × £45 = £3,600 | 120 hours × £60 = £7,200 |
| Direct vendor/usage allowance | £600 | £900 |
| Direct contribution before shared costs | £10,800 (72%) | £6,900 (46%) |
| Two-client direct contribution | £21,600 | £13,800 |

Capacity assumption to confirm this week: 12 effective prelaunch weeks through 12 February, excluding the Christmas break; Tech 30 hours/week, HE 9 hours/week and Euan 10 hours/week. That is 360 Tech hours (including 60 reserved for assurance/fixes), 108 HE hours and 120 Euan hours. This is an effort envelope for the narrow MVP, not an estimate for the full prototype feature set.

Those 588 shared prelaunch hours would cost £26,460 at the same illustrative £45 blended rate. If all were expensed in year one, the capped two-client contribution leaves a £4,860 shortfall before other overheads, legal/security work, insurance, tax and financing. Founder unpaid time still has an opportunity cost. £30k annual value validates demand; it does not fund three full-time salaries.

Ongoing allocation per client: proposed 24 Tech, 44 HE and 12 Euan hours annually, including the 24-hour onboarding allowance. Across two clients, reserve 160 delivery hours and track usage monthly. Confirm February availability can cover the parallel onboarding peak. If the developer has materially fewer than 25–30 hours/week, or institutional requirements add major integrations, reduce product scope, use approved managed components, add funded capacity or move the deadline.


Contribution = annual fee − attributable delivery labour − direct vendor / usage costs.


## 9. The next seven days

| By | Owner | Tangible result |
|---|---|---|
| Sun 8–Mon 9 Nov | Euan + team | Agree the outcome, £15k floor, two-client limit, weekly hours and a hard boundary around the managed email-first service. |
| Tue 10 Nov | HE | Write the buyer problem, metric dictionary outline, six-route review list and five validation questions. Identify practitioner introductions without starting the January outbound campaign. |
| Wed 11 Nov | Tech | Document current demo versus production gaps; choose a short vendor/architecture shortlist and security acceptance checklist; estimate the narrow scope against available hours. |
| Thu 12 Nov | Euan | Draft founding package and contract/PO process; identify legal/DPO/security advice needs; create the researched-account template and initial 40-account selection criteria. |
| Fri 13 Nov | All, led by Euan | Hold a scope/capacity decision: approve the offer and build envelope, or cut features now. Assign every milestone a lead and evidence requirement. |
| By Sun 15 Nov | Euan | Finish one-page business case and cash/runway model; confirm named owners and next week's validation plan. No domain, vendor purchase or outreach is authorised merely by this plan. |

1. Decision 1: actual available hours and paid versus founder-contributed time for each person; the budget/runway to reach first receipts.
2. Decision 2: target institution/cohort size, email-first channel, 80-hour cap and whether the first offer is annual with a validation stage or a separately paid pilot.
3. Decision 3: legal contracting entity, responsible signatory, professional legal/security support and insurance requirements; verify ICO fee/registration obligations as applicable.
4. Decision 4: university-approved hosting, messaging/survey providers, residency/transfers and minimum security evidence; do not choose tools solely because the demo uploads to Plesk.
5. Decision 5: choose the first two design-partner profiles, not just a list of supposedly vulnerable institutions; verify budget and a realistic procurement route.

## 10. Risks, contingencies and sources

| Risk / trigger | Owner | Response |
|---|---|---|
| Approval route cannot finish by 12 Feb | Euan | Reforecast immediately; secure the next decision milestone and retain synthetic demos. A later safe launch is preferable to an unauthorised import. Two clients by February is a stretch target, not a guarantee. |
| Weak January engagement / no funded sponsor | Euan | Review positioning and account quality weekly; widen the researched pipeline, use introductions and stop proposals without budget/authority. Do not cut below £15k while retaining the full scope. |
| One developer overloaded / critical defect | Tech | Freeze enhancements, prioritise access/data/send safety, use approved managed components and defer builder parity/AI/WhatsApp. Retain rollback and a named contingency contact; buy specialist assurance if needed. |
| Metric mismatch, sparse data or regulatory change | HE | Pause misleading comparisons, show unknowns/uncertainty and verify release-specific definitions. Recheck OfS consultation decisions in January and before live release; separate operational insight from official ratings. |
| Insufficient adviser capacity or harmful proxy | HE + university | Reduce contact volumes, agree response/escalation ownership and review flags for bias. RAG must prompt a supportive conversation, not restrict opportunities or label personal worth. |
| Late receipts or uncontrolled custom work | Euan | Maintain a cash forecast; negotiate lawful PO/payment terms and a written change process. Do not spend assumed annual ACV as if already collected. |

Readiness status as of 8 November 2026: the following are required evidence gates, not completed work. These recorded statuses are not an interactive task system; update this Page as evidence arrives.

- [ ] Two funded annual scopes and procurement routes confirmed
- [ ] Production security, tenant isolation and restore evidence accepted
- [ ] Each client's contract/DPA, purpose, data flow, retention and DPIA decision approved
- [ ] Methodology, survey routing, comparators and unknowns validated
- [ ] University staff trained; support queue and incident owners named
- [ ] Audience/suppression reconciled and campaign explicitly authorised
Source position checked 8 November 2026. Legal requirements and official definitions below are distinct from the proposed prices, caps, effort, funnel and dates in this plan. ICO guidance notes that parts are under review following the Data (Use and Access) Act 2025; have the university DPO and qualified advisers verify the applicable position before live processing.

- [ICO — controller/processor contract terms and security](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract)
- [ICO — DPIA screening, high risk and prior consultation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/)
- [ICO — AI security and data minimisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-should-we-assess-security-and-data-minimisation-in-ai/)
- [OfS — TEF dashboard: consultation status and known data issues](https://www.officeforstudents.org.uk/data-and-analysis/tef-data-dashboard/data-dashboard/)
- [OfS — current student outcomes and progression definition](https://www.officeforstudents.org.uk/data-and-analysis/student-outcomes-data/)
- [HESA / Jisc — Graduate Outcomes definitions, census and occupations](https://www.hesa.ac.uk/support/definitions/graduates)
