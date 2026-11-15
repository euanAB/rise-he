# RISE HE — University Institution Admin Final Consolidated Specification

**Document ID:** RISE-HE-UNI-ADMIN-SPEC-2026-11-09  
**Audience:** University institution administrators, analysts, careers staff, and billing contacts using the RISE HE portal (their own tenant only).  
**Status:** Final consolidated specification for the **available chat and call history** dated **7–9 November 2026 (Europe/London)**. Production items are **requirements to build**, not claims of live software. The static HTML mock-up is design-only.  
**Revised:** 9 November 2026 (Europe/London).  
**Files:**
- Box: `/workspace/RISE-HE-University-Admin-FINAL-Specification.md`
- REFS: `C:\Users\euanm\CODING\RISE HE\REFS\03-docs-specs\RISE-HE-University-Admin-FINAL-Specification-2026-11-09.md`

**Available-history limit.** This document consolidates user and relayed call requirements found in the accessible session corpus for 7–9 Nov 2026, plus the workspace build specification and project-pack Markdown. Original phone audio is unavailable; call content is taken from chat relays. It is **not** a claim that every future conversation is included.

---

## 0. Reading guide

| Label | Meaning |
|---|---|
| **REQ-…** | Stable requirement ID |
| **PROD** | Intended production behaviour from functional requests / build specification |
| **DESIGN** | Requested for the static HTML mock-up (9 Nov: design-only, not function). Do **not** auto-promote every DESIGN control into a separate PROD mandate unless it also appears under PROD |
| **OPEN** | Asked or proposed; not locked — do not invent a formula or behaviour |
| **MD-ADD** | Clarifying acceptance wording added in this consolidation for implementability; sourced from the build specification or said text, not a new commercial commitment |
| **D** | Typed by Euan |
| **R** | Phone content as relayed into chat (not original audio) |
| **MD** | Build / project-pack Markdown |

**In scope:** university tenant admin / analyst / careers / billing experience.  
**Out of scope as university sidebar:** RISE superadmin console, prospect e-sign, operator Cloudflare/Plesk tools, cross-tenant margin (see Appendix C — eight internal items).

**Static demo vs production.** The upgraded HTML file is a click-through visual demo. Production is a secure multi-tenant SaaS. Where screenshots are missing from REFS, this text still defines expected behaviour; missing images are noted in §4.3 and are not a blocker for the text specification.

---

## 1. Product purpose (university view)

RISE HE helps universities run **pre-Jisc** graduate check-in campaigns, identify who needs careers support, offer transferable-skills help, and keep auditable evidence that may **support** TEF / league-table work.

**Hard rules (PROD):**
- Do not coach official Graduate Outcomes answers or claim to be TEF or a ranking.
- Do not guarantee TEF awards, employment, or red→green improvement.
- Keep **official published metrics**, **early RISE survey proxies**, and **individual support traffic lights** separate and labelled.
- Opening lists or drafting never sends messages; sends need confirmation, consent/suppression checks, and audit.

**Primary personas:** University admin · Data team / analyst (typical landing) · Careers · Billing (if invited).

---

## 2. Information architecture

### 2.1 Sidebar

**Six tabs confirmed in the upgrade sequence (R):** Dashboard · Profiles · Campaigns · Careers · Settings · Billing  

**Added (R):** Reports (or Summary) · Traffic lights (clickable rows)

**Order in current static mock-up (DESIGN):**  
1 Dashboard · 2 Reports · 3 Profiles · 4 Traffic lights · 5 Campaigns · 6 Careers · 7 Settings · 8 Billing

**Superseded:** Outcomes→Graduates→Campaigns→Careers (first demo); interim four-tab sidebar PDF.

**Not top-level tabs (surfaces inside other areas):** AI right dock; campaign builder / WhatsApp preview; graduate record; Careers sub-views (Overview, Team queue, My caseload, Allocation flow); upload / student linking / live connection (under Profiles or Settings — placement OPEN if not already nested); tickets/help (location OPEN).

**Early D:** “admin overview” with settings + **live journey/flow diagram** (Klaviyo-like) — maps to Campaigns builder / admin diagram, not a ninth top-level tab.

### 2.2 DESIGN mock-up vs PROD

On **9 Nov** the caller said they are focusing on **design only, not function** for the HTML demo (static, desktop ~1440px, Pulse + Klaviyo visual benchmarks, SaaS-level polish, no working AI/send/drag).

| | Mock-up `rise-he-portal-upgraded.html` | Production |
|---|---|---|
| Goal | Click-through visual demo | Secure multi-tenant SaaS |
| Interaction | CSS `:target`; controls illustrative/disabled | Full RBAC, audit, live data |
| SHA256 | `7d203048dbd088989ba2933a79302cb934239824eae8db8b04ebe845b4951f46` | — |

**7–8 Nov Cursor build-spec phone updates remain PROD.** Promote a DESIGN control into PROD only when it also has a functional request or build-spec item.

---

## 3. Shell, branding, and copy-from map

### 3.1 Shell

Slim left rail; main workspace; **right-hand RISE HE Assistant** (Composer look).  
**Logos (D):** top-left **RISE HE**; top-right **university** mark (example Bucks SVG). Caller corrected “uni left / RISE right” to this arrangement.  
White workspace, navy accents; Pulse + Klaviyo hybrid (D).

### 3.2 Places to copy from (inspiration vs production code)

**Inspiration patterns only** (layout, hierarchy, spacing, composer chrome). Do **not** treat as literal production code to copy, and do **not** port Pulse auth/phone/business logic into RISE HE.

| Reference | Exact path or URL | Use |
|---|---|---|
| Pulse UI kit | `REFS\02-pulse-ui-kit\pulse-ui-kit\` (86 files) + `pulse-ui-kit.zip` | Visual tokens: `00-design/globals.css`, `03-admin-patterns/*`, `04-ready-to-use/*` |
| Pulse Showcase PDF | `REFS\06-pulse-showcase-pdf\ORIGINAL-LOCAL-SBD_Academy_Platform_Showcase.pdf` | **Content-verified local alternative** (~25 pages, Oct 2026 Pulse Educator/Student/Teach / SBD London). Hash differs from originally uploaded bytes. Visual patterns only |
| UI screenshots | `REFS\01-screenshots-klaviyo-pulse\` | See §3.3. **#05 Metrics, #06 Messages, #07 Billing still missing** |
| Branding | `REFS\04-branding-assets\` | `rise-he-logo.png`, header, BNU svg, preview |
| Build specification | `REFS\03-docs-specs\rise-he-cursor-build-spec-workspace.md` (+ alt copies); workspace `/workspace/rise-he-cursor-build-spec.md` | **PROD normative text** |
| Project pack | `REFS\03-docs-specs\project-pack-docs\` | Methodology, hosting, launch |
| Question set PDF | `REFS\03-docs-specs\BNU-HE-Question-Set.pdf` | Survey source companion |
| Stakeholder / sidebar PDFs | `REFS\03-docs-specs\RISE-Graduates-HE-*.pdf`, sidebar guide | Aspiration / interim IA |
| Cost model | `REFS\05-other-user-refs\Rise-client-income-vs-outgoings-model.xlsx` | Planning only |
| Demo HTML | `CODING\RISE HE\Demo\rise-he-portal-upgraded.html` | Generated DESIGN — not a source ref |
| Manifest | `REFS\06-manifest\MANIFEST.md` | Inventory authority |
| Pulse GitHub | [https://github.com/euanAB/pulse](https://github.com/euanAB/pulse) | Early visual direction (D) |
| Klaviyo Flows product | [https://www.klaviyo.com/uk/features/flows](https://www.klaviyo.com/uk/features/flows) | Flow-builder layout inspiration |
| Klaviyo help — Getting started with flows | [https://help.klaviyo.com/hc/en-us/articles/115002774932](https://help.klaviyo.com/hc/en-us/articles/115002774932) | Flow concepts (inspiration) |
| Klaviyo help — Billing overview | [https://help.klaviyo.com/hc/en-us/articles/115000976672](https://help.klaviyo.com/hc/en-us/articles/115000976672) | Billing IA pattern: Overview / Payments & Invoices / Preferences |
| Klaviyo help — Campaigns | [https://help.klaviyo.com/hc/en-us/articles/115005054847](https://help.klaviyo.com/hc/en-us/articles/115005054847) | Campaigns list / create / reporting pattern |
| Dribbble mood — Financial analytics SaaS | [https://dribbble.com/shots/25933160-Financial-Data-Analytics-SaaS-Dashboard-UI-UX-Design](https://dribbble.com/shots/25933160-Financial-Data-Analytics-SaaS-Dashboard-UI-UX-Design) | Mood only (D) |
| Dribbble mood — Sales analytics B2B | [https://dribbble.com/shots/25468740-Sales-Analytics-B2B-Dashboard-UI-UX-Design](https://dribbble.com/shots/25468740-Sales-Analytics-B2B-Dashboard-UI-UX-Design) | Mood only (D) |

### 3.3 Screenshot inventory (not complete)

| # | Local recovered file (content-matched) | Role |
|---|---|---|
| 01 | `01-LOCAL-Pulse-SBD-Academy-Dashboard-Hi-Euan.png` | Pulse-style dashboard (shorter crop) |
| 02 | `02-LOCAL-Klaviyo-Profiles-table-2337.png` | Profiles table |
| 03 | `03-LOCAL-Klaviyo-Flow-Abandoned-Checkout.png` | Flow builder |
| 04 | `04-LOCAL-Klaviyo-Profile-Elana-Dodd-Details.png` | Profile details |
| 08 | `08-LOCAL-Klaviyo-Home-How-can-I-help-Euan.png` | Home / assistant greeting (crop) |
| 05–07 | **Missing** | Metrics, Messages, Billing screenshots |

Do **not** claim the original eight chat-upload hashes are on disk. Local variants are sufficient for consolidated design direction; the three missing files are noted, not invented.

---

## 4. Page catalogue (fields, actions, scopes, statuses)

Each page lists **surface**, **scope**, **key fields**, **actions**, **statuses**, and **PROD vs DESIGN**. Where a formula is not locked in source, it is marked **OPEN**.

### REQ-NAV-01 Dashboard — PROD + DESIGN

**Surface:** Primary analyst/admin landing.  
**Scope:** Current tenant only; filterable by campaign, cohort, subject, year.

**Expected metric strip (PROD — from perfect-dashboard brief D + build-spec §4 / Appendix A):**

| Metric | Definition / notes | Denominator / unknown handling |
|---|---|---|
| **Progression %** | Share of graduates whose answers place them in the early “progression-positive” proxy (highly skilled paid work **or** further study in the demo proxy). **Not** the full current OfS progression algorithm. | Valid answered population only; unknowns excluded from % and shown as missingness. Label as **early RISE proxy** vs any official published figure |
| **Skills use %** | Share answering Likert 1–2 (Strongly agree / Agree) that they use what they learned in their current activity | Valid Likert answers only; Neutral/Disagree/Strongly disagree and unanswered stay out of the positive %; unknowns labelled |
| **Earnings** | Average / band presentation from salary / income questions | Salary bands alone do **not** determine exact mean/median (**OPEN** whether to collect an approved numeric field or clearly label estimation). State employed population, hours and annualisation assumptions when shown |
| **Future-plan fit** | Share whose current activity fits future plans (LIKERT positive 1–2) — separate “track” metric alongside highly skilled jobs | Same unknown rules as skills use |
| **Subject breakdown** | Same metrics sliced by subject | Suppress/small-n rules **OPEN**; show n |
| **Year-over-year** | Same metrics compared across graduation years / campaign years | Align cohorts carefully; missing prior year → show n/a, do not invent |
| **OfS provider benchmark** | Latest **published** OfS provider figures the university is allowed to show | Source/release date required; never invent comparator; **OPEN** which exact releases are licensed for display |
| **League-table lens** | Parallel view of league-relevant early proxies (not a claimed rank) | Keep separate from TEF lens and from individual RAG |
| **Campaign engagement counts** | Invited / completed / in progress / need support (plus timing-buffer risk counts) | Non-overlapping engagement states elsewhere sum to 100% of audience (see Reports) |
| **AI summary + suggested rating** | Narrative + suggested rating | Needs human review; **never** overwrites recorded RAG |

**Filters / drill-down (PROD):** campaign selector (also DESIGN visual); subject; graduation year; cohort; traffic-light / buffer status. Drill-down opens cohort list or graduate records with scroll position preserved.  
**DESIGN:** Campaign selector updates metrics visually in the mock-up only.  
**Individual USP path:** from summary → individual graduate page (traffic light, answers, contact history, timing status, owner, next action).

### REQ-REP-01 Reports / Summary — PROD + DESIGN

**Surface:** Overview of key metrics across campaigns; per-campaign reports.  
**Key fields / widgets:** engagement state cards; cumulative funnel; clicks / completes / averages (R); as-of timestamp; population filters.

**PROD engagement states (non-overlapping, sum to 100% of audience):**
1. not sent / failed  
2. delivered, read status unknown  
3. read, not clicked  
4. clicked, not started  
5. partially completed  
6. fully completed  

**Separate cumulative funnel:** sent → delivered → read → clicked → started → completed.  
WhatsApp missing reads → `unknown` (not fabricated “opened”). Denominators and as-of labelled. Permissioned export.

### REQ-PROF-01 Profiles — PROD + DESIGN

**Surface:** Searchable cohort table (Klaviyo Profiles–like). Visual ref: screenshot #02 when using LOCAL file.  
**Columns (minimum expected):** name; student/institutional ID; course; graduation year/month; subject; campaign membership / lists; engagement state; support RAG; buffer/timing badge; owner/adviser; last contact; consent/suppression flags.  
**Actions:** search/sort/filter; upload/import; export; open graduate record; bulk select (selection ≠ send).  
**Sub-surfaces:** Upload (CSV/XLSX); Student linking; Live connection (connector OPEN).

### REQ-TL-01 Traffic lights — PROD + DESIGN

**Surface:** Clickable rows → individual responses / graduate record.  
**Lenses (independent):** TEF lens; league-table lens; optional **overall** (toggleable on/off — D).  
**Per row:** reason text for amber/red; suggested next action (support, not coaching GO answers); buffer/timing badge **beside** support RAG (not merged into it).  
**Statuses:** Red / Amber / Green for support; buffer statuses Overdue / At risk / On track / Completed / Needs verification.  
**Not** official personal TEF grades.

### REQ-GRAD-01 Graduate record — PROD + DESIGN

**Opened from:** Profiles, Traffic lights, Careers caseload/queue, Reports drill-down.

**Sections / fields:**
- **Profile:** name, IDs, course, subject, graduation year/month, contact channels, consent/suppression, adviser/owner, lists/campaigns attached.
- **Latest campaign response:** activity path, key answers, completion %, survey version.
- **Progress:** question-level completion against shared SurveyState.
- **Quick actions:** Email; C4 / phone; leave a note; call summary; contact summary.
- **Recommended questions + answer boxes** (phone/assisted capture); AI panel surfaces the same when record is open (DESIGN + PROD Composer).
- **Audit log:** chronological staff actions (email/call/note/status/assignment) with actor + timestamp.
- **History:** received / opened / clicked / survey step journey with timestamps.
- **Bottom metadata strip:** dates uploaded; lists attached; graduation year; similar summary fields (R).  
  **MD-ADD expected counts on strip/header:** campaign membership count; latest campaign name + state; contact attempt count; open tasks count — where data exists.

**PROD rules:** live ContactEvents / SurveyState / AuditEvent; consent-checked actions; phone-assisted answers share survey state with `CAREERS_PHONE_ASSISTED` + `assisted_by`; RAG recalculated from answers and **never forced green**.

### REQ-CAMP-01 Campaigns list — PROD + DESIGN

**Fields:** name; cohort; channel strategy; status; dates (start/end derived from timing); audience size; budget/eligibility summary.  
**Statuses:** draft → review → approve → live (and completed/archived as needed).  
**Actions:** create; open builder; submit for review; approve (surfaces recipients, routes, dates, budget, channel eligibility); pause. **Selection ≠ send.**

### REQ-CAMP-02 Builder — DESIGN visual + PROD survey builder

**DESIGN/R:** Klaviyo-like canvas — trigger / action / condition / delay; arrows; handles; palette; rearrange (static in mock-up).  
**PROD:** Guided branching; 2026 HE V2 template; plain-language “If answer is X, then ask Y”; test preview with branch trace; validation for dead ends/loops; undo/redo; versioned publishing; hosted white-label pages; custom domains. Graph view optional, not the sole UX.  
**Early D:** Live multimedia journey diagram in admin overview — same family as builder/diagram.

### REQ-CAMP-03 Preview + Send demo — DESIGN (+ future PROD sandbox)

WhatsApp-style bubble preview; “Send demo communication” beside Preview (Klaviyo-like). **No working send in mock-up.** Future PROD demo-send still needs sandbox/allowlist.

### REQ-CAR-01 Careers — PROD + DESIGN

**Sub-tabs / views:**
1. **Overview** — numbers, prioritised tasks, people to contact (D).  
2. **Team queue** — whole careers team queue.  
3. **My caseload** — signed-in user’s assigned students: name, course, graduation year, graduation month; static follow-along indicator (DESIGN).  
4. **Allocation flow** — node-and-connection builder: graduates (source) → rules (subject / need / traffic light) → adviser destinations; arrows (DESIGN visual; PROD assignment rules underlying).

**PROD capabilities:** non-completer outreach (Not started / Incomplete); personalised WhatsApp/email with preview + Send confirm; consent/suppression at preview and send; templates outside 24h window; phone-assisted completion queue; careers analytics (§9); delegation; dedupe vs automated reminders; conversation/contact log per record.

### REQ-SET-01 Settings — PROD (+ DESIGN chrome)

**Sub-areas:** Institution · Users & roles · Cohorts & timing · Branding & domain · Security & SSO · Data & GDPR · Audit.  
**PROD:** invites/roles; 90-day lock; SSO; buffer config; domain/TLS status; retention; tickets/help (requested — **location OPEN**).  
**OPEN (D):** per-university WhatsApp **profile picture** configuration.

### REQ-BILL-01 Billing — PROD + DESIGN

**Sub-tabs (Klaviyo-inspired IA):** Overview · Payments & invoices · Preferences. Tenant-only.  
**Fields:** contracted plan/pricing band; allowances; invoices; payment history; as-of.  
**Finance / cost-per-completion** (65p **planning** allowance vs provider actuals, hosting) — PROD; may nest under Billing; **never** show RISE margin or other tenants. Plan-change preview with effective date; contract-bound changes need approval routing.

### REQ-AI-01 Assistant dock — DESIGN chrome + PROD Composer

**DESIGN:** Composer look; show recommended questions when a record is open.  
**PROD actions:** grounded Q&A with citations, filters, valid n, as-of, missingness; draft campaign from plain English (saves as **draft**); draft survey/WhatsApp/email copy; recommend priorities; page/student/campaign context; RBAC on every tool call; **never** publish or send without human confirm.

---

## 5. Cross-cutting production logic (fully articulated)

Normative source: `/workspace/rise-he-cursor-build-spec.md` (and REFS copy). This section restates the logic so implementers are not forced to infer basics from other docs.

### 5.1 Five answer origins, transport, ingest, and staff credit

*Dimension 1 — `answer_origin` (product route). Required on every answer. The five values are:*

1. **`HOSTED_PAGE`** — the student answers on the hosted web survey, whoever sent the invite.  
2. **`WHATSAPP_AUTOMATED`** — the student answers in the automated WhatsApp conversational flow.  
3. **`CAREERS_PHONE_ASSISTED`** — a careers staff member enters answers during a phone call.  
4. **`CAREERS_EMAIL_ASSISTED`** — a careers staff member records answers received through staff email outreach.  
5. **`CAREERS_WHATSAPP_ASSISTED`** — a careers staff member records answers given in a staff-run WhatsApp conversation.

`UNKNOWN` is allowed **only** as an explicit exception for historical or imported records where evidence of the true origin is missing. **New answers can never be UNKNOWN.**

*Dimension 2 — `transport` (medium):* `web` | `whatsapp` | `email` | `phone`. Stored separately; never substitutes for origin.

**Further rules:**
- **`ingest_method`:** `native` | `file_import` (including Perlos) | `live_connection`. **Not** an origin. An imported answer keeps its historical true origin where evidenced; otherwise `UNKNOWN`.
- **Contact initiation** (`initiated_by`: automated or staff, plus invite channel) is on ContactEvent, separate from answer origin. Example: staff WhatsApp invite + student answers on web → origin `HOSTED_PAGE`, not `CAREERS_WHATSAPP_ASSISTED`.
- **CurrentAnswer** unique on `(tenant, student, campaign, survey_version, question)`; counted **once** under its origin.
- **AnswerRevision** immutable; never adds to answer counts.
- Every answer carries **actor** (student / staff / system) and **assisted_by** (verified staff identity, never inferred; **required** for CAREERS_* origins).

**Staff credit (Careers analytics):** credit **only** CAREERS_* origins with verified `assisted_by`. **Exclude** `HOSTED_PAGE` and `WHATSAPP_AUTOMATED`. Reassignment changes current workload from effective date forward; **never** transfers historical credit.

### 5.2 Verified W and Jisc timing formulas

| Symbol | Definition |
|---|---|
| **W** | Verified expected Jisc window-opening date, **per graduate** |
| **B** | Cohort buffer in months (e.g. 3–6; configurable — **not** a fixed product default) |
| **I** | Intervention deadline = **W − B** |
| **L** | Intervention lead time in days |
| **C** | Campaign duration in days |
| Campaign end | **I − L** |
| Campaign start | **end − C** |

**Date handling:** month subtraction clamps to month-end; dates are date-only in Europe/London.  
**Missing or unverified W →** status **Needs verification / Unscheduled**.  
**Buffer statuses:** Overdue, At risk, On track, Completed (stage-aware), shown **next to and separate from** support RAG.  
**Changes:** recompute a versioned, audited preview; an approved live campaign is **never** changed silently.

### 5.3 Confirmed 90-day inactivity lock

**What locks:** a **user membership / account** after **90 days with no successful interactive authenticated login** (UTC storage; Europe/London display). This is a **user security** rule, not a survey-setting lock.

**Does not reset last login:** background API traffic, token refreshes, failed/blocked logins, bot jobs, password-reset requests alone.

**On lock:** revoke existing sessions/refresh tokens; deny protected APIs; record the transition once with reason/evidence. Enforce elapsed inactivity of at least 90 × 24 hours at the auth gate as well as via scheduled sweep.

**Distinct states:** Invited · Active · Inactivity-locked · Deactivated. Expired invitations / never-logged-in users follow **invitation expiry**, not an invented login date. Immediate deactivation does not wait 90 days.

**Unlock:** authorised active institutional admin unlock, **or** secure user re-verification (verified identity, single-use expiring tokens, configured MFA). Unlock must **not** restore revoked roles or reactivate a deliberately deactivated membership. SSO IdP login does **not** override a lock automatically. Local password reset must not bypass enforced SSO.

**Last admin:** no exception to the 90-day rule; RISE support recovery is a distinct least-privileged audited process with institutional identity checks — not an unauthenticated backdoor. One institution’s admin cannot unlock another’s.

**OPEN:** lock scope at tenant-membership vs global user identity for multi-institution identities — resolve before release without weakening the rule.

### 5.4 Perlos import (file-first)

**Name/vendor:** **unverified** (spelling appears as Perlos/Purlos in discussion — treat as the same OPEN vendor question).  
**Approach:** file-first CSV/XLSX exports. **Export schema and sample files are OPEN.** No API assumed. **No access to or extraction from a Perlos source happens from this specification.**

**Expected import job behaviour (PROD acceptance):**
- mapping preview; match on student ID and institutional keys; duplicate detection + explicit merge policy; dry run with validation/error reports (no write);
- record consent source; historical channels unknown → import as `unknown`, never fabricate;
- staged transactional load with rollback; idempotent re-run;
- reconciled counts (source vs imported vs rejected); retention/permissions; secure transfer; full audit trail;
- imported answers keep evidenced `answer_origin`; else `UNKNOWN` with missing-evidence flag; `ingest_method=file_import`.

**Entities involved:** ImportJob / ImportRow; Student / StudentIdentifier; CurrentAnswer / AnswerRevision; ContactEvent; AuditEvent.

### 5.5 Campaign routing, approval, publish

- States: draft → review → approve → live.  
- Approval surfaces recipients, unknown timing, dates, routes, expected usage/budget, channel eligibility.  
- Selecting/assigning records **never** sends.  
- Sends: idempotent, rate-limited, consent/suppression checked, audited outcomes.  
- Versioned survey/content; historical answers and in-flight routes not silently rewritten.

### 5.6 Hosted web vs WhatsApp shared state, resume, edits, reminders, assisted answering

**Shared state:** one central SurveyState per student × campaign × survey version, **per question**, across web, WhatsApp, and phone.

**Stage reminders (PROD):**
1. Invite unread, or read status unknown → WhatsApp reminder (`unknown` is valid; read receipts not always available).  
2. Read but link not clicked → reminder.  
3. Partial completion → nudge; offer to continue on WhatsApp from the saved question.  
4. Complete → thank-you on hosted page; **cancel all pending nudges**.

Reminder limits, consent, and opt-outs apply. Manual careers outreach shares the same resume state and is deduplicated against automated reminders.

**Question-level edits / versioning:** AnswerRevision immutable; CurrentAnswer updated once per logical question; survey/version publish is versioned; do not rewrite historical answers when a new survey version is published.

**Assisted answering:** phone/email/WhatsApp-assisted entry by staff into the same shared record with `assisted_by` + CAREERS_* origin; updates metrics and RAG in real time; RAG never forced green.

### 5.7 Roles, invitations, security, SSO

**Roles:** University admin · Data team · Careers team · (RISE operator/finance — internal, not uni sidebar).

| Capability | Uni admin | Data team | Careers |
|---|---|---|---|
| Invite/edit/deactivate/remove users, assign roles | ✅ | ❌ | ❌ |
| Configure SSO | ✅ | ❌ | ❌ |
| Campaign/flow/timing config | ✅ | ✅ | view timing |
| Branding publish, custom domain | ✅ | ✅ if granted | ❌ |
| Upload / Perlos / live connection | ✅ | ✅ | ❌ |
| Careers CRM, outreach, phone assist | ✅ | view | ✅ assigned/authorised |
| Careers Team Analytics | ✅ | ✅ | own activity only |
| Finance: own subscription / cost exposure | ✅ | OPEN | ❌ |
| Billing, plan change | ✅ | ❌ | ❌ |
| Tickets | ✅ | if granted | if granted |
| Sandbox create/promote config | ✅ | ✅ | ❌ |
| Audit log | ✅ | read (scoped) | ❌ |

**Invitations:** email invite; expiring links; audited acceptance; MFA/SSO as configured. Last active admin cannot be removed. Permissions enforced server-side everywhere (UI, API, exports, Composer, jobs).

**SSO (required):** SAML 2.0 or OIDC; admin-configured issuer/entity ID, ACS/redirect, metadata, cert rotation with overlap, verification test before activation, verified email-domain binding; signed assertions; issuer/audience; nonce/state/PKCE; replay protection; secure HttpOnly rotating sessions; reject foreign IdPs; roles from RISE membership not IdP admin claims; JIT/SCIM **OPEN**; break-glass only if approved, time-limited, audited.

### 5.8 Support tickets, data retention, exports

**Tickets:** subject; configurable priority/status; reply threads; safe minimised attachments (validate type/size; scan/quarantine); role-checked visibility; audited notifications; prompt users not to attach raw graduate data/credentials. Location of Tickets/Help in IA is **OPEN**.

**Help:** in-app onboarding and searchable versioned docs; distinguish public product guidance from tenant-private support content.

**Retention / GDPR:** lawful basis per purpose; minimisation; retention schedules with deletion; subject access and erasure; no personal data in URLs or logs; append-only audit covering logins, locks, roles, config, sends, imports, promotions, exports, finance edits.

**Exports:** permissioned TEF / league-table reporting exports with methodology version, population/filter/denominator/as-of, unknown/suppression context — never pretend a proxy is an official submission. Staff activity exports separately permissioned. Billing invoices separately authorised. Export/download audited.

### 5.9 Domains, channels, sandbox, finance costs

**Custom domains (required):** university subdomain (e.g. `survey.uni.ac.uk`) via DNS TXT verification then CNAME to RISE edge; managed ACME TLS; statuses pending DNS / verifying / issuing cert / active / error / expiring; HSTS when active; hostname bound to tenant; default `*.risehe` fallback; dangling CNAME warnings. Also discussed: platform subdomain e.g. `bnu.risesurvey.com` if owned (D). Unique opaque student URLs (D). MVP DNS may be manual at contract signing (R).

**Channels:** hosted web, WhatsApp, email, phone-assisted — **not SMS**. Provider selection OPEN (Twilio researched, not purchased). IFTTT asked (D) — not selected as native survey platform. 24-hour WhatsApp customer-service window only after inbound. Voice notes charged per message category, not per KB. Planning allowance **65p** per student contacted (switchable to per-completed-survey) is **not** a tariff.

**Sandbox:** simulation sinks / allowlisted recipients only; no production secrets/jobs; promote **configuration only** (never responses, users, tokens); simulated costs labelled and excluded from production finance.

**Finance tab:** budget allowance vs provider actuals **never summed**; hosting illustrative £75/month shared (£30 app / £25 DB / £10 storage / £10 monitoring); VAT separate; university cannot see margin/internal costs/other tenants.

---
## 6. Questionnaire — 2026 HE Version 2 (logic summary)

**Provenance:** Caller-pasted 2026 HE Version 2 conversational flow → `/workspace/risehe-whatsapp-demo.html` (46 question nodes). Companion PDF may exist under REFS (`BNU-HE-Question-Set.pdf`).  
**Status:** **demo/reconstruction** — HE specialist review required before live publication. Treat wording below as the **approved-for-demo** reconstruction; anything still needing specialist sign-off is **review**.

**Six main activities (ACT):**  
1. Employed/Self-employed  
2. In education  
3. Working on a professional portfolio  
4. Looking for a job  
5. Applying to study a course  
6. Other (travel, caring for someone, retired etc)

**Branching:** see Appendix S for the full `plan(ans)` rules and every question’s wording/options.  
**Hosted web vs WhatsApp:** same logical question set and shared SurveyState/resume (§5.6). Conversational outbound message-count estimates in the demo (by activity ≈14–17) are **not** hosted-web send volumes.  
**Closing:** careers contact offer + neutral GO information pointing to graduateoutcomes.ac.uk (not a RISE-owned GO submission).

---

## 7. Admin journeys (production target)

1. Dashboard → campaign filter → Reports or Traffic lights.  
2. Profiles import → Cohorts & timing → builder → preview/approve → live.  
3. Reports → Careers allocation → queue/caseload → record → log contact / AI questions → RAG updates.  
4. Settings (users/SSO/branding/domain); Billing (plan/invoices); tickets as placed.

---

## 8. Acceptance checklist (university-visible PROD)

- [ ] Sidebar matches admin IA; Dashboard first for admin/analyst.  
- [ ] Official vs early proxy vs individual RAG labels; overall toggle; buffer beside RAG.  
- [ ] Engagement states + funnel; unknown reads; consent + dedupe on outreach.  
- [ ] Shared resume; five origins + staff credit rules; careers analytics attribution.  
- [ ] Verified W timing math; Needs verification when W missing.  
- [ ] Users/SSO/90-day lock/session revoke; domain TLS; tenant isolation; sandbox rules.  
- [ ] Billing tenant-only; planning costs not sold as contracted tariffs.  
- [ ] Assistant cannot send/publish without explicit confirm.  
- [ ] Perlos dry-run/idempotent/rollback; UNKNOWN only with missing-evidence on import.  
- [ ] DESIGN mock-up labelled synthetic where non-functional.  
- [ ] Survey V2 reviewed by HE specialist before live.

---

## 9. Feature inventory crosswalk (prior 49 + additions)

One row per inventory item so omissions stay visible. **UF-01…UF-49** reconstruct the prior user-feature inventory compiled from the caller’s audit request and the same 7–8 Nov corpus (tabs, pages, options actually mentioned). **UF-50+** are explicit later additions (mainly 9 Nov DESIGN and further build-spec items). **Couriers** remains an audit-request word only — see UF-49 and §10.

| ID | Feature / surface | Maps to | Class | One-line intent (from source) |
|---|---|---|---|---|
| UF-01 | Dashboard / home | REQ-NAV-01 | PROD+DESIGN | Analyst landing with summary metrics then individual USP |
| UF-02 | Reports / Summary | REQ-REP-01 | PROD+DESIGN | Overview metrics; clicks/completes/averages; per-campaign reports |
| UF-03 | Profiles / graduates table | REQ-PROF-01 | PROD+DESIGN | Searchable cohort table; open records |
| UF-04 | Traffic lights page | REQ-TL-01 | PROD+DESIGN | Clickable RAG rows; TEF / league / overall lenses |
| UF-05 | Campaigns list | REQ-CAMP-01 | PROD+DESIGN | Draft→live campaign management |
| UF-06 | Campaign / flow builder | REQ-CAMP-02 | DESIGN+PROD | Klaviyo-like canvas (DESIGN); guided branching (PROD) |
| UF-07 | Careers overview | REQ-CAR-01 | PROD+DESIGN | Numbers, tasks, people to contact |
| UF-08 | Careers allocation flow | REQ-CAR-01 | DESIGN+PROD | Node-and-connection adviser assignment |
| UF-09 | My caseload | REQ-CAR-01 | DESIGN+PROD | Signed-in adviser’s assigned students table |
| UF-10 | Team queue | REQ-CAR-01 | DESIGN+PROD | Whole careers team queue |
| UF-11 | Settings | REQ-SET-01 | PROD+DESIGN | Institution, users, timing, branding, SSO, GDPR, audit |
| UF-12 | Billing | REQ-BILL-01 | PROD+DESIGN | Plan, invoices, payment history, preferences |
| UF-13 | Graduate record detail | REQ-GRAD-01 | PROD+DESIGN | Profile, response, actions, audit, history, metadata |
| UF-14 | AI Assistant / Composer | REQ-AI-01 | DESIGN+PROD | Right dock; grounded Q&A; drafts; no silent send |
| UF-15 | Upload page | REQ-PROF-01 / §5.4 | PROD | CSV/XLSX import |
| UF-16 | Student linking | REQ-PROF-01 | PROD | Dedupe / link institutional IDs |
| UF-17 | Live connection | Integrations | PROD/OPEN | Connector to student records/CRM — scope OPEN |
| UF-18 | Hosted survey landing pages | §5.6 / builder | PROD | White-label mobile-first survey pages |
| UF-19 | Custom domains + TLS | §5.9 | PROD | CNAME + managed certs; status UI |
| UF-20 | Cross-channel resume | §5.6 | PROD | Shared per-question state web↔WhatsApp↔phone |
| UF-21 | Stage reminders | §5.6 | PROD | Unread / no-click / partial nudges; cancel on complete |
| UF-22 | Manual careers outreach | REQ-CAR-01 | PROD | Non-completer WhatsApp/email with confirm |
| UF-23 | Phone-assisted completion | REQ-CAR-01 / §5.1 | PROD | Staff enter answers; CAREERS_PHONE_ASSISTED |
| UF-24 | Preview campaign | REQ-CAMP-03 | DESIGN | WhatsApp bubble preview |
| UF-25 | Send demo communication | REQ-CAMP-03 | DESIGN | Demo send control beside Preview |
| UF-26 | Per-graduate audit log | REQ-GRAD-01 | DESIGN+PROD | Chronological staff actions |
| UF-27 | Journey history timeline | REQ-GRAD-01 | DESIGN+PROD | Received/opened/clicked/survey steps |
| UF-28 | Metadata summary strip | REQ-GRAD-01 | DESIGN+PROD | Upload dates, lists, graduation year, counts |
| UF-29 | Dashboard campaign selector | REQ-NAV-01 | DESIGN+PROD | Filter dashboard to a campaign |
| UF-30 | Users & invitations | §5.7 | PROD | Invite, roles, deactivate; invite expiry |
| UF-31 | SSO (SAML/OIDC) | §5.7 | PROD | Required institutional IdP login |
| UF-32 | 90-day inactivity lock | §5.3 | PROD | Auto-lock; revoke sessions; unlock rules |
| UF-33 | Support tickets | §5.8 | PROD | Status, priority, threads (IA location OPEN) |
| UF-34 | Help / docs / onboarding | §5.8 | PROD | In-app guidance |
| UF-35 | Finance / cost per completion | §5.9 / Billing | PROD | 65p allowance vs actuals; hosting; no margin |
| UF-36 | Careers Team Analytics | §5.1 / §9 | PROD | Per-staff workload; no productivity league |
| UF-37 | Jisc timing buffer | §5.2 | PROD | W/B/I/L/C; risk badges |
| UF-38 | TEF / league export path | §5.8 | PROD | Permissioned exports with methodology labels |
| UF-39 | Notifications | CRM | PROD | RAG shifts, assignments, timing risks; deduped |
| UF-40 | GDPR / retention / SAR | §5.8 | PROD | Lawful basis, deletion, audit |
| UF-41 | Per-university sandbox | §5.9 | PROD | Simulation sinks; config-only promote |
| UF-42 | Perlos file import | §5.4 | PROD/OPEN | File-first migration; schema OPEN |
| UF-43 | Five-origin provenance | §5.1 | PROD | Origins + transport + ingest separation |
| UF-44 | Expert / recommended workflows | CRM | PROD | Publishable workflows universities can use |
| UF-45 | Branding / white-label | Settings / builder | PROD | Logo, colours, contrast; draft/publish |
| UF-46 | WhatsApp channel | §5.9 | PROD | Templates, window, webhooks; provider OPEN |
| UF-47 | Email channel | §5.9 | PROD | Transactional email; reminders/outreach |
| UF-48 | Scrollable cohort / insights states | Dashboard/Reports | PROD | Virtualised list; 100% state cards + funnel |
| UF-49 | “Couriers” | — | **Not a feature** | Word appeared only in the audit request text; **no substantive courier/shipping requirement found; no courier feature assumed** |
| UF-50 | Reports click-through traffic-light rows | REQ-TL-01 | DESIGN+PROD | Added explicitly in 9 Nov upgrade sequence |
| UF-51 | Allocation as true flow (not kanban columns) | REQ-CAR-01 | DESIGN | Clarified 9 Nov |
| UF-52 | AI panel auto-surfaces recommended questions | REQ-AI-01 / GRAD | DESIGN+PROD | When record open |
| UF-53 | Logo placement RISE left / uni right | §3.1 | DESIGN | Caller correction |
| UF-54 | Desktop ~1440px mock-up canvas | §2.2 | DESIGN | Explicit viewport |
| UF-55 | WhatsApp profile picture per uni | Settings | OPEN | Asked D |
| UF-56 | Disposable per-uni WhatsApp number | Channels | OPEN | Liability isolation discussion |
| UF-57 | Life satisfaction 0–10 question | Appendix S `life` | PROD survey content | In V2 demo flow; support context, not TEF measure |
| UF-58 | Admin live journey diagram | Campaigns/overview | DESIGN/PROD family | Early D multimedia flow chart |

### Careers analytics dimensions (explicit)

Per staff member, filterable by date / campaign / cohort / staff, with drill-down to events: CRM entries; logged calls; questions answered with phone assistance; questions answered with message/WhatsApp assistance; outreach sent; cases assigned/open/closed; other end-to-end activity. Deduplicate by logical answer identity. Exclude automated and self-service answers from staff credit. Presentation = workload balancing, **not** a performance score. Optional weighted capacity inputs are **proposed/OPEN** and must show assumptions.

---

## 10. Open questions

1. Permanent sidebar order (Reports / Traffic lights placement).  
2. Tickets/Help location in IA.  
3. Finance vs Billing nesting.  
4. Which 9 Nov DESIGN-only controls enter v1 beyond build-spec overlap.  
5. WhatsApp profile picture per uni — required?  
6. Disposable vs stable WhatsApp numbers.  
7. Jisc scheduling reference source per cohort; live connector v1 scope.  
8. Recover screenshots #05–#07 into REFS if still needed for design.  
9. **Couriers:** the word appeared only in the audit request; **no substantive courier/shipping requirement was found; no courier feature is assumed.** Do not reinterpret as Careers.  
10. Perlos exact vendor name + export schema/sample files.  
11. OfS benchmark release licensing for in-app display; earnings numeric vs band-only.  
12. SSO JIT vs SCIM; break-glass policy; 90-day lock membership vs global identity scope.  
13. Signed pricing/allowances (bands below are planning only).

---

## 11. Traceability (source eras)

| Era | Class | Highlights |
|---|---|---|
| 7 Nov survey/demo | D | V2 flow, WhatsApp simulator, admin diagram+settings, dashboard/USP, branding, builder, AI panel, Careers CRM, Pulse hybrid, analyst persona |
| 7–8 Nov launch/cost | D | Dates, £15k×2 aim, ClickUp space, Twilio costs, 65p, Excel, pricing bands discussion |
| 8 Nov build-spec calls | R | Timing, hosted pages, resume, outreach, insights+phone, Composer, tickets/billing, users, 90-day, analytics, provenance, domains, finance/Perlos/SSO/sandbox |
| 8 Nov domain/onboarding | D/R | `survey.*.ac.uk` + `*.risesurvey.com`, Cloudflare/Plesk, manual DNS at signing, profile pic, disposable number |
| 9 Nov design upgrade | R | Six+Reports+Traffic lights; design-only; caseload/allocation/record/AI/audit/history; builder Preview/Send demo; logos; Pulse kit |
| Early TEF notes | D | Metric definitions; RI targeting narrative; draft service prices — Appendix A only |

Date/message markers for the said-only corpus used in this consolidation appear in **Appendix D** (not in the main reader text).

---

## Appendix A — Commercial / planning (not admin screens)

**Minimum annual goal (confirmed planning aim):** two founding universities at **£15,000** minimum each annually → £30k ACV planning figure (not cash/profit).

**Proposed subscription bands (build-spec; annual ex VAT; not signed; not verified market prices):**
| Invited graduates | Annual ex VAT |
|---|---|
| Up to 1,500 | £15,000 |
| 1,501–3,000 | £20,000 |
| 3,001–5,000 | £27,500 |
| Above 5,000 | Custom quote |

Actual signed contract allowances and procurement terms prevail.

**Early service-price sketch (D notes — separate from subscription bands; unverified draft thoughts):**
- Graduate survey with details: **£10k**
- Analysis of results + traffic-light system for TEF and league tables with amber/red reasons and suggested actions: **£5–10k**
- Annual HESA/GO analysis including weak subjects + CUG overall/subject prediction for next year: **£5k**

**About “10k+10k+5k complimentary year-1 / 20k/25k”:** a complimentary year-1 packaging of £10k+£10k+£5k equalling £20k/£25k **was not found** in the accessible said-only corpus or build-spec text reviewed for this consolidation. **Do not present that packaging as sourced.** If it exists in an unreachable call, mark it OPEN until evidenced. Preserve the **£15k minimum goal** and the **band table** above as the sourced planning figures; preserve the **early £10k / £5–10k / £5k service sketch** as a distinct early note, not as the only pricing.

**Other planning notes:** five-client Excel model (defaults include 5×£15k revenue); WhatsApp rate-card examples; 65p allowance; hosting £75/month illustrative; sales narrative targeting providers at risk of “requires improvement” using public TEF dashboard numbers — **re-verify OfS rules before use**. Launch milestones (early Jan outreach; demos from ~18 Jan; end-Feb comms readiness) do not override DPO/security gates.

---

## Appendix B — Mock-up facts

`/workspace/rise-he-portal-upgraded.html` · SHA256 `7d203048dbd088989ba2933a79302cb934239824eae8db8b04ebe845b4951f46` · generated DESIGN demo · original `rise-he-portal.html` unchanged · Demo copy under `CODING\RISE HE\Demo\`.

---

## Appendix C — RISE-internal scope (eight items; not university sidebar)

1. Prospect record (URL, name, logo, expected profiles, notes)  
2. Agreement + e-sign before university access  
3. Post-signature nominated contact invite; uni admin adds admins/billing/careers  
4. RISE staff domain/logo/favicon approval  
5. Manual Cloudflare → Plesk at signing (MVP)  
6. Client onboarding wizard on **RISE** dashboard (asked D)  
7. Cross-client margin / internal staff costs  
8. Operator break-glass; provisioning automation backlog  

---

## Appendix D — Source markers (available history)

Discussions reviewed span **7–9 November 2026 (Europe/London)**. Said-only exports covering the accessible user/call corpus for that window were used alongside `/workspace/rise-he-cursor-build-spec.md` and `/workspace/rise-he-project-pack/**`. Original phone audio is unavailable. No claim is made that unreachable future calls are included.

---

## Appendix S — 2026 HE Version 2 survey catalogue

**Provenance:** Question nodes, option lists, and `plan(ans)` branching extracted from `/workspace/risehe-whatsapp-demo.html` (built from the caller’s pasted 2026 HE Version 2 conversational flow). **Status:** demo/reconstruction — HE specialist review required before live publication. Original paste may contain ambiguous numeric annotations. Hosted-web questionnaire reuses the same logical question set with shared state/resume (see §7).

### Option lists (shared)

**ACT**

1. Employed/Self-employed
2. In education
3. Working on a professional portfolio
4. Looking for a job
5. Applying to study a course
6. Other (travel, caring for someone, retired etc)

**SAL**

1. <£24k
2. £24k–27k
3. £27k–30k
4. £30k–33k
5. £33k–36k
6. £36k–39k
7. £39k–42k
8. £42k–45k
9. >£45k

**YN**

1. Yes
2. No

**LIK**

1. Strongly agree
2. Agree
3. Neither agree nor disagree
4. Disagree
5. Strongly disagree

**CF**

1. Very likely
2. Likely
3. Neither likely nor unlikely
4. Unlikely
5. Very unlikely
6. Don't know

**LEVELS**

1. Undergraduate
2. Postgraduate
3. PhD
4. Other

**RETURN**

1. Yes, just taking a year out
2. Yes, but further in the future
3. Not in the foreseeable future

**RTYPE**

1. Studies
2. Employment
3. Self-employment

### Branching logic (`plan(ans)`)

1. Always start with `activity` (Main activity, 1–6).

2. **activity = 1** Employed/Self-employed → `empType`:

   - empType 1 or 2 (FT/PT) → `jobTitle`, `jobStart`, `qualReq`, `salary`, `seeking`

   - empType 3 (self-employed) → `selfTitle`, `selfStart`, `selfIncome`, `seeking`

   - empType 4 (volunteering) → `volRole`, `volStart`, `seeking`

   - if `seeking` = Yes → `seekSupport`

3. **activity = 2** In education → `eduLevel`, `eduCourse`, `eduInst`, `eduEnd`

4. **activity = 3** Portfolio → `portDetails`, `returnIntent`; if returnIntent is “year out” or “further in the future” → `returnType`

5. **activity = 4** Looking for a job → `jobsWanted`, `hadInterviews`, `upcoming`; if upcoming=Yes → `interviewWhen`; then `blocker`; if blocker=Other → `blockerOther`; then `jobSupport`

6. **activity = 5** Applying to study → `appLevel`, `appInst`, `appStart`, `appOffers`, `appSupport`, `appBackup`

7. **activity = 6** Other → `otherWhat`, `otherDetails`, `returnIntent`; same conditional `returnType` as portfolio

8. **Shared closing block (all activities):** `fitPlans` (LIKERT; wording depends on activity via `activityNoun`); if answer ≥ 3 (Neither / Disagree / Strongly disagree) → `plansWhy`. Then `useSkills` (LIKERT); if ≥ 3 → `skillsWhy`; if skillsWhy reason = Other → `skillsOther`. Then `cfSubject`, `cfProvider`, `cfQual`, `cfDiff` (CF likelihood), `life` (0–10 scale), `helpful` (careers contact Y/N + link).

9. Conversational demo closes with careers contact details and neutral GO survey information pointing to graduateoutcomes.ac.uk (not a RISE-owned GO submission).


**Outbound volume estimate in WhatsApp demo (by activity):** 1→16, 2→15, 3→14, 4→17, 5→16, 6→15 messages. Hosted web uses the same branch graph with page/resume UX rather than message count.

**Dynamic question text:** `fitPlans` and `useSkills` substitute “current work” / “current role” / “current study” / “current activity/activities” via `activityNoun(ans)`.

### Full question set (46 nodes)

_All nodes exist in the catalogue; only those selected by `plan(ans)` are asked in a given session._

#### `activity` — Main activity (`choice`)

Hi Alex, it's Jenni from University 👋 Since completing the BA Example course, we want to continue to support you with your career as a graduate. To help us provide tailored support, are you...?

Just for now, reply back with a number from 1 to 6, and you'll get a chance to share your thoughts in a moment! ⚡ If you are doing more than one of these things, select the option you consider as your main activity.

1. Employed/Self-employed
2. In education
3. Working on a professional portfolio
4. Looking for a job
5. Applying to study a course
6. Other (travel, caring for someone, retired etc)

#### `empType` — Employment type (`choice`)

Thank you for answering some key questions to help see how you're doing. Which of these best describes your employment?

1. Full-time employment
2. Part-time employment
3. I am self-employed, working freelance, or running my own business
4. I am volunteering/in an unpaid role

#### `jobTitle` — Job title & company (`text`)

Well done for finding employment! To ensure we can find the best support for you, please confirm your job title and the company you work for. Just type below!

_Free text._

#### `jobStart` — Employment start date (`text`)

Final couple of questions now. Please confirm the start date of your employment. A rough estimate is fine, like September 2025 or January 2026 📅

_Free text._

#### `qualReq` — Qualification required? (`choice`)

Did you need the qualification that you completed a year ago to get the job?

1. Yes, both the level and subject of qualification was a formal requirement
2. Yes, the level of qualification was a formal requirement
3. Yes, the subject of the qualification was a formal requirement
4. Yes, while the qualification was not a formal requirement it did give me an advantage
5. No, the qualification was not required
6. Don't know

#### `salary` — Salary band (`choice`)

What is your current salary range? (If you're paid hourly, an annual estimate is fine.)

1. <£24k
2. £24k–27k
3. £27k–30k
4. £30k–33k
5. £33k–36k
6. £36k–39k
7. £39k–42k
8. £42k–45k
9. >£45k

#### `selfTitle` — Self-employed title & business (`text`)

Amazing! To ensure we can find the best support for you, please confirm your job title and the name of your company/service.

_Free text._

#### `selfStart` — Self-employment start date (`text`)

Please confirm the start date of your self-employment. A rough estimate is fine, like September 2025 or January 2026 📅

_Free text._

#### `selfIncome` — Est. annual income (`choice`)

What is your estimated annual income from self-employment?

1. <£24k
2. £24k–27k
3. £27k–30k
4. £30k–33k
5. £33k–36k
6. £36k–39k
7. £39k–42k
8. £42k–45k
9. >£45k

#### `volRole` — Volunteering role & organisation (`text`)

Thanks for letting us know. What is your volunteering role and organisation?

_Free text._

#### `volStart` — Volunteering start date (`text`)

When did you start volunteering? A rough estimate is fine, like September 2025 or January 2026 📅

_Free text._

#### `seeking` — Seeking new job/promotion (`choice`)

Last question about your employment! Are you currently seeking a new job or a promotion?

1. Yes
2. No

#### `seekSupport` — Support wanted (job/promotion) (`text`)

How can we support you in this process?

_Free text._

#### `eduLevel` — Course level (`choice`)

Thank you for answering some key questions to help see how you're doing, and well done for starting a new course! What type of course is it?

1. Undergraduate
2. Postgraduate
3. PhD
4. Other

#### `eduCourse` — Course name (`text`)

What course are you studying? Just type your full course name below! For example, MA Environmental Humanities...

_Free text._

#### `eduInst` — Institution (`text`)

Where are you studying? Just type the institution below.

_Free text._

#### `eduEnd` — Course end date (`text`)

When does the course end? A rough estimate is fine, like September 2026 or January 2027 📅

_Free text._

#### `portDetails` — Portfolio details (`text`)

Thank you for answering some key questions to help see how you're doing. With regards to your professional portfolio, could you please provide more details about your activities, if applicable?

_Free text._

#### `jobsWanted` — Jobs sought (`text`)

Thank you for answering some key questions to help see how you're doing. With regards to your job search, what sort of jobs are you looking for?

_Free text._

#### `hadInterviews` — Had interviews (`choice`)

Have you had any interviews?

1. Yes
2. No

#### `upcoming` — Upcoming interviews (`choice`)

Do you have any upcoming interviews?

1. Yes
2. No

#### `interviewWhen` — Interview date (`text`)

When is your interview scheduled? (Estimate if not confirmed)

_Free text._

#### `blocker` — Blocker (`choice`)

What's been the blocker to getting a job offer in the past?

1. Rejection before interview
2. Rejection following interview
3. Other

#### `blockerOther` — Blocker (other) (`text`)

Please specify

_Free text._

#### `jobSupport` — Support wanted (job search) (`text`)

How can we support you in this process?

_Free text._

#### `appLevel` — Applying for level (`choice`)

Thank you for answering some key questions to help see how you're doing. With regards to your applications to pursue further study, what type of course are you applying to?

1. Undergraduate
2. Postgraduate
3. PhD
4. Other

#### `appInst` — Institutions applied to (`text`)

Which institutions have you applied to?

_Free text._

#### `appStart` — Planned start (`text`)

When are you planning to begin your studies? (e.g. September 2026, January 2027, next semester)

_Free text._

#### `appOffers` — Offers (`choice`)

Have you received offers yet?

1. Conditional
2. Unconditional
3. Not yet

#### `appSupport` — Support wanted (applications) (`text`)

Is there any way we can support you in this application process?

_Free text._

#### `appBackup` — Backup plan (`text`)

What is your backup plan if your application is unsuccessful?

_Free text._

#### `otherWhat` — Current activity (`choice`)

Thank you for answering some key questions to help see how you're doing. What are you up to?

1. Travel
2. Caring
3. Retired
4. Other

#### `otherDetails` — Activity details (`text`)

Could you please provide more details about your activities, if applicable?

_Free text._

#### `returnIntent` — Return intention (`choice`)

Do you intend to return to studies or employment in the future?

1. Yes, just taking a year out
2. Yes, but further in the future
3. Not in the foreseeable future

#### `returnType` — Plan to return to (`choice`)

What would you plan to return to?

1. Studies
2. Employment
3. Self-employment

#### `fitPlans` — Fits future plans (`choice`)



1. Strongly agree
2. Agree
3. Neither agree nor disagree
4. Disagree
5. Strongly disagree

#### `plansWhy` — Future plans & support (`text`)

Why is this, what are your future plans and what can Uni do to help you get on the right track with them?

_Free text._

#### `useSkills` — Using what I learned (`choice`)



1. Strongly agree
2. Agree
3. Neither agree nor disagree
4. Disagree
5. Strongly disagree

#### `skillsWhy` — Skills reason (`choice`)

Why is this?

1. I feel that my learnings did not benefit the path I ultimately chose
2. My learnings would benefit my preferred activity, but I am currently pursuing something else
3. Other

#### `skillsOther` — Skills reason (other) (`text`)

Please specify

_Free text._

#### `cfSubject` — Again: different subject (`choice`)

If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Do a different subject

1. Very likely
2. Likely
3. Neither likely nor unlikely
4. Unlikely
5. Very unlikely
6. Don't know

#### `cfProvider` — Again: different provider (`choice`)

If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Study at a different provider

1. Very likely
2. Likely
3. Neither likely nor unlikely
4. Unlikely
5. Very unlikely
6. Don't know

#### `cfQual` — Again: different qualification (`choice`)

If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Work towards a different type of qualification

1. Very likely
2. Likely
3. Neither likely nor unlikely
4. Unlikely
5. Very unlikely
6. Don't know

#### `cfDiff` — Again: something different (`choice`)

If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Decide to do something completely different

1. Very likely
2. Likely
3. Neither likely nor unlikely
4. Unlikely
5. Very unlikely
6. Don't know

#### `life` — Life satisfaction (0–10) (`scale`)

On a scale of zero (extremely dissatisfied) to ten (extremely satisfied), how satisfied are you with your life nowadays?

_Free text._

#### `helpful` — Careers info helpful (`choice`)

As a graduate of University, you can continue to receive dedicated support from our Careers & Employability team. Check out all the support we provide here: https://example.edu/careers

Has this been helpful?

1. Yes
2. No


---

## Document history

| Date | Change |
|---|---|
| 2026-11-09 | First consolidation |
| 2026-11-09 | Said-only rebuild; DESIGN vs PROD |
| 2026-11-09 | Expanded self-contained final: origins, W timing, 90-day, Perlos, Dashboard metrics, full V2 appendix, AI/roles/fees, rich pages, UF-01… crosswalk, couriers wording, real URLs, pricing distinction |

---

*End of specification.*
