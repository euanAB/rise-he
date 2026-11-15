# RISE HE — Cursor Build Specification (standalone)

> Build specification for Cursor, written 8 November 2026 (Europe/London). It describes **requirements to build**, not features that already exist. The HTML prototypes (`rise-he-portal.html`, `risehe-whatsapp-demo.html`) use synthetic data and are **not production-ready**. This spec does not authorise deployment, provider configuration, data imports, SSO connections, or sending messages.
>
> Structure: Sections 1–12 are the normative build spec. **Appendix A** keeps the earlier detailed requirements text so nothing is lost; if Appendix A conflicts with Sections 1–12, Sections 1–12 win. **Appendix B** is the coverage checklist for the latest requirements.

---

## 1. Overview

**Purpose.** RISE HE is a multi-tenant pre-Jisc graduate-outcomes SaaS. Universities run outreach and check-in campaigns with graduates **before** the official Jisc Graduate Outcomes survey window opens. Each campaign finds graduates who need careers support and offers them real education and help around transferable skills. The aim is better graduate outcomes, which may in turn support TEF and league-table position. **That result is not guaranteed.** The platform must never coach answers to the official survey, misrepresent the official survey, or claim to be equivalent to TEF or a ranking.

**Primary surfaces.**
- Analyst dashboard (institution-level summary and individual-graduate pages).
- Scrollable cohort list.
- Careers CRM and workflow.
- Campaign and flow builder.
- White-label hosted survey landing pages.
- Right-docked AI Composer.
- Finance tab.
- Admin tools: users, SSO, billing, tickets, help, audit and sandbox.

**Branding.** The product has its own *RISE HE Portal* identity: white workspace, navy accents, slim left sidebar and the RISE HE Assistant/Composer docked on the right. The layout is inspired by Pulse but must not clone it.

**Client pattern reference (prospect example).** One prospect runs an initial survey, then 3 follow-ups and an email, then repeats the cycle in October. Its 7 batches have these displayed counts:

| Batch | Count |
|---|---|
| 1 | 1,194 |
| 2 | 821 |
| 3 | 716 |
| 4 | 656 |
| 5 (email) | 628 |
| 6 | 385 |
| 7 | 302 |

- These counts total **4,702 sends**: 4,074 non-email sends (assumed to be WhatsApp until confirmed) and 628 emails.
- The initial invitations total 1,579 and the reminders total 2,495.
- These are **sends, not unique people**, and the year is unspecified. Do not use this example to change the base forecast.

**Cost and commercial references.**
- **WhatsApp budget:** 65p per student contacted. This is a planning allowance, not a tariff. It can be switched to a per-completed-survey basis.
- **Hosting:** an illustrative shared £75/month, made up of £30 app, £25 database, £10 storage and £10 monitoring.
- **Excel model:** `/workspace/xlsx/rise-finance-oKWuuy/rise-five-client-income-vs-outgoings.xlsx`, with these defaults:

| Item | Value |
|---|---|
| Revenue (5 × £15,000) | £75,000 |
| Labour | £18,000 |
| WhatsApp | £3,250 |
| Hosting | £900 |
| **Ongoing remainder** | **£52,850** |
| Build | £26,460 |
| **Year-one remainder** | **£26,390** |

- The remainders are before unbudgeted costs and tax and exclude VAT. They are **not** profit and **not** cash flow.
- The WhatsApp-to-hosted-web cost model (which counts only invite, remind and resume messages) is kept separate from the cost model for a survey run fully in chat.

```mermaid
flowchart LR
  U[Upload / Perlos file import / live connection] --> L[Student linking & dedupe]
  L --> C[Cohort + Jisc timing buffer]
  C --> K[Campaign draft → review → approve]
  K --> W[WhatsApp / email invite]
  W --> H[Hosted branded survey]
  H -->|partial| R[Stage reminders / careers manual outreach / phone assist]
  R --> H
  H -->|complete| T[Thank-you + RAG recalculation]
  T --> D[Dashboard, insights, finance, careers analytics, TEF export]
```

---

## 2. Roles & Permissions

**Roles:**
- **University admin:** manages users, SSO, branding, billing, tickets, delegation and cohort settings.
- **Data team:** configures campaigns, flows, timing, imports and exports.
- **Careers team:** works its own careers workspace and assigned or authorised records only.
- **RISE operator / RISE finance:** internal privileged roles. Only these roles can see cross-university consolidation, RISE margins and internal staff costs.

Permissions are enforced on the server for every request: in the UI, the API, exports, the AI Composer and background jobs.

| Capability | Uni admin | Data team | Careers | RISE operator/finance |
|---|---|---|---|---|
| Invite/edit/deactivate/remove users, assign roles | ✅ | ❌ | ❌ | support only, audited |
| Configure SSO (issuer/entity ID, metadata, certs, domain binding) | ✅ | ❌ | ❌ | assist, audited |
| Campaign/flow/timing config | ✅ | ✅ | ❌ (view timing) | ❌ |
| Landing-page branding publish, custom domain | ✅ | ✅ if granted | ❌ | ❌ |
| Upload / Perlos import / live connection | ✅ | ✅ | ❌ | ❌ |
| Careers CRM, non-completer outreach, phone assist | ✅ | view | ✅ assigned/authorised scope | ❌ |
| Careers Team Analytics | ✅ | ✅ | own activity only | ❌ |
| Finance tab: own subscription and own cost exposure | ✅ | open decision | ❌ | ✅ |
| RISE cross-client margin, internal staff costs, consolidation | ❌ | ❌ | ❌ | ✅ RISE finance only |
| Billing, plan change, tickets | ✅ | tickets (if granted) | tickets (if granted) | ✅ |
| Sandbox create/promote config | ✅ | ✅ | ❌ | ✅ |
| Audit log | ✅ | read (scoped) | ❌ | ✅ |

**User lifecycle:**
- Admins invite users by email; invitation links expire.
- Admins assign and change roles, deactivate users and remove users. All changes are audited.
- Deactivation revokes access and sessions immediately.
- The institution's last active admin cannot be removed.
- **Confirmed 90-day inactivity lock:** an account with no successful login for 90 days is locked automatically. Locking revokes existing sessions. A locked account stays locked until an admin unlocks it or the user completes secure re-verification. Re-verification never restores an account that an admin deliberately deactivated.

**SSO (CONFIRMED REQUIRED, not optional).** Tenants must be able to sign in through their existing institutional identity provider (IdP) using SAML 2.0 or OIDC.
- **Admin-controlled configuration:**
  - issuer / entity ID, redirect/ACS URLs and metadata;
  - certificate rotation, with overlap windows;
  - a verification test before activation;
  - binding of verified tenant email domains.
- **Validation:**
  - signed assertions and tokens;
  - issuer and audience checks;
  - nonce, state, PKCE and clock-skew limits;
  - replay protection;
  - secure, HttpOnly, rotating sessions.
- **Rejection:** reject untrusted or mismatched tenant IdPs.
- **Roles and access:** role and membership come from RISE HE's own tenant membership. An IdP claim can never grant admin on its own.
- **Provisioning:** explicit provisioning and deprovisioning rules are required. JIT and SCIM are open decisions.
- **The 90-day lock still applies to SSO users.** IdP login does not override a lock automatically.
- **Local passwords:** where SSO is enforced, a local password reset must not bypass SSO.
- **Break-glass:** a break-glass admin account is allowed only if approved, strongly protected, time-limited and audited.

---

## 3. Core Features

1. **Campaigns:**
   - Each campaign follows draft → review → approve → live.
   - Approval shows the recipients, routes, dates, budget and channel eligibility.
   - Selecting or assigning records never sends anything.
   - Sending is idempotent and rate-limited.
2. **Intuitive guided flow builder:**
   - Guided setup and templates, including the 2026 HE Version 2 survey.
   - Plain-language branching ("If answer is X, then ask Y").
   - A test preview with a branch trace.
   - Validation for dead ends and loops.
   - Undo/redo and versioned publishing.
   - The graph view is optional, not the main experience.
3. **White-label, mobile-first hosted survey landing-page builder:**
   - Logo upload (validated and sanitised).
   - Colour and theme settings, with a contrast check.
   - Mobile, tablet and desktop previews.
   - Draft and publish versions.
   - Delivered from one shared tenant-aware app, not per-university native apps. This is the primary cost-saving mechanism.
   - Secure, opaque student links that contain no personal data.
4. **Custom domains (REQUIRED):**
   - Each university can serve its landing pages from its own subdomain (e.g. `survey.uni.ac.uk`).
   - Domain ownership is verified with a DNS TXT record. The university then adds a **CNAME** pointing to the RISE edge.
   - **SSL/TLS certificates** are issued and renewed automatically (ACME/managed certs).
   - The UI shows status: pending DNS, verifying, issuing cert, active, error, or expiring.
   - HSTS once the domain is active.
   - Hostnames are bound to their tenant, and serving a hostname for the wrong tenant is rejected.
   - The default `*.risehe` host remains as a fallback.
   - The platform warns about dangling CNAMEs and removes them safely.
   - Domain costs are budgeted.
5. **Cross-channel survey state and resume:**
   - There is one central saved state per student, campaign and survey version, held per question across web, WhatsApp and phone.
   - **Stage reminders:**
     - Invite unread, or read status unknown → WhatsApp reminder. WhatsApp read receipts are not always available, so "unknown" is a valid state.
     - Read but link not clicked → reminder.
     - Partial completion → nudge, with an offer to continue on WhatsApp from the saved question.
     - Complete → thank-you page, and all pending nudges are cancelled.
   - Reminder limits, consent checks and opt-outs apply to every reminder.
6. **Careers manual outreach:**
   - A list of non-completers, filtered to Not started or Incomplete.
   - Individual or batch selection.
   - Personalised WhatsApp or email.
   - A recipient preview and an explicit Send confirmation.
   - Consent and suppression are checked at preview time and again at send time.
   - WhatsApp messages outside the 24-hour window must use an approved template.
   - Manual outreach shares the same resume state as automated reminders and is deduplicated against them.
7. **Phone-assisted completion queue:**
   - A careers-tab list of partial responses.
   - Opening a record shows the student's contact number and a call action. Staff enter answers into the same shared record, attributed to them with a timestamp.
   - Saving updates campaign metrics and the student's RAG in real time.
   - The RAG is recalculated from the answers and is **never forced to green**.
8. **AI Composer (core), docked on the right:**
   - Modelled on Klaviyo's composer.
   - Answers natural-language questions with data-grounded answers, citations and stated denominators.
   - Drafts a campaign from plain English, saving it as a draft for review.
   - Drafts survey questions and WhatsApp/email copy.
   - Recommends actions, such as which students to prioritise.
   - Is aware of the current page and the selected student or campaign.
   - Enforces RBAC on every tool call.
   - Never publishes or sends without human review.
9. **Ticketing, help and billing:**
   - Tickets with status, priority and reply threads.
   - Docs and in-app onboarding guidance.
   - Billing page showing the plan and pricing band, invoices and payment history.
   - Plan changes preview the price and effective date. Contract-bound changes are routed for approval.
10. **Finance tab (§3.1)** and **per-university sandbox (§3.2)**.

### 3.1 Finance tab (real-time cost per completion)

**Purpose.** Show cost per completion, per campaign and per university in near real time. Also show WhatsApp cost, hosting and running costs against income, feeding the five-client model.

**Budget vs actual — never add the two together:**
- **Budget allowance:** 65p × students contacted. A toggle switches the basis to 65p × completed surveys.
- **Actual provider fees:** as recorded from provider usage or invoices, with currency, FX rate, source and last-sync time.
- **Status of every cost line:** `estimated`, `pending`, `actual` or `reconciled`. Supplier figures may be labelled "live" only when an integrated provider API supplies them. Otherwise they are labelled imported or estimated.

**Calculation rules:**
- **Reconciliation:** document the treatment of refunds, credits, failed sends, undelivered messages and charged-but-failed messages (a documented policy for each).
- **Cost per completion** = attributable costs ÷ **unique completed** students. A denominator of 0 shows "n/a", never infinity or £0.
- **Shared hosting** (£75/month illustrative) is counted **once** and then allocated across tenants. The allocation method (equal split, per student, or per message) is documented and visible to RISE finance.
- **Cost types:**
  - Recurring and one-off (build) costs are kept separate.
  - VAT is shown separately; net figures are the default.
  - Salaried and hourly labour are both supported, with no double counting.

**Visibility:**
- A university admin sees **only their own subscription and their own cost exposure**. They never see RISE's cross-client margin, internal staff costs or other tenants' data.
- RISE operator/finance see the cross-university consolidation.
- How much finance detail each university role gets is an open decision. Whatever is decided, the platform never exposes other tenants.

**Excel link:**
- Uses an explicit export/sync adapter that maps ledger totals to the model's input cells. Formulas stay in Excel.
- No existing real-time Excel integration is claimed.

#### 3.1.1 WhatsApp message costs, voice notes and media limits (checked 8 Nov 2026)

These are provider list rates for UK recipients. They are separate from the 65p planning allowance above and do not replace it.

**Pricing basis.** WhatsApp is charged **per message, by Meta category** (marketing, utility, authentication, service) and recipient country. Twilio adds a flat per-message fee in both directions. Neither published tariff has a size-based or duration-based messaging charge. So a non-template voice note, image or document sent inside the 24-hour customer service window costs the same as a service text message. This is not the same as WhatsApp *voice calling*, which is billed per minute on a separate tariff.

| Item (UK) | Meta fee (USD) | Twilio fee (USD) | All-in USD | ≈ GBP at planning FX $1 = £0.79 (not a live rate) |
|---|---|---|---|---|
| Marketing template | 0.0635 | 0.005 | **0.0685** | ≈ £0.0541 (5.41p) |
| Utility template (charged inside or outside the window) | 0.022 | 0.005 | **0.027** | ≈ £0.0213 (2.13p) |
| Service message (non-template text, voice note or media, inside the 24h window) | first 1,000 per number per month free, then 0.022 | 0.005 | 0.005 → 0.027 | ≈ £0.0040 → £0.0213 |
| Inbound student message (any type) | 0 | 0.005 | **0.005** | ≈ £0.0040 |

- Meta also publishes its own GBP card (marketing £0.0458, utility/service £0.0159) for accounts billed in GBP. Twilio bills in USD.
- A voice note or media message is **not** marketing or utility because of what it contains. Category follows the message type: a non-template message is service; a template takes its approved category.
- Outside the 24-hour window, only an **approved template** can be sent. Do not assume an audio template exists. Template media headers are image, video, gif or document. To send audio, wait for the student to reply (which opens the window), then send it as a service message.
- Not included above: media storage, audio generation or transcription, AI, hosting and VAT. Twilio media URLs and Meta media IDs have limited validity, so store a durable copy if it is needed later.

**Media limits that apply when sending through Twilio:**
- Images (JPG, JPEG, PNG): **5 MB**.
- Audio (OGG with Opus only for outbound, AMR, 3GP, AAC, MPEG/MP3) and video (MP4, H.264 + AAC): **16 MB** (Meta per-type cap).
- Documents (PDF, DOC, DOCX, PPTX, XLSX): **20 MB outbound** (Twilio's total message cap). No filename or caption via Twilio.
- Inbound media from students: **16 MB** per message (Twilio).
- Stickers (WebP): Meta allows 100 KB static and 500 KB animated. Twilio does not publish sizes or confirm animated support, so treat stickers as unsupported until tested.

**Sources (read 8 Nov 2026):**
- Meta pricing and Oct 2026 rate cards: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing (effective 1 Oct 2026; free tier: "Each business phone number has one free tier of 1,000 delivered service messages per month").
- Twilio WhatsApp pricing: https://www.twilio.com/en-us/whatsapp/pricing ("$0.005, inbound or outbound"). That page is labelled "current as of September 2026" and still says utility inside the window is free; Meta's current page supersedes this.
- Twilio media guidance: https://www.twilio.com/docs/whatsapp/guidance-whatsapp-media-messages. Meta media reference: https://developers.facebook.com/docs/whatsapp/cloud-api/reference/media.

#### 3.1.2 Adaptive per-student channel routing (hosted web vs WhatsApp)

**Goal.** For each student, choose the channel for the next step that is least friction and lowest cost. Routing is a configurable, testable policy, not a fixed heuristic.

**Key rule about the 24-hour window.** Only an **inbound WhatsApp message from the student** opens or resets the window. Twilio: "Customer service windows are valid for 24 hours after the most recently received message" (https://www.twilio.com/docs/whatsapp/api). Web page opens, link clicks and web answers do **not** open the window. Never assume that reaching question 5 (or any question) means the window is open, and never assume WhatsApp is always cheaper.

**Data held per student, campaign and survey version (central saved state):**
- Position: last answered question and next applicable question (branching-aware).
- Last channel used, and answer provenance per question (existing origin/transport model).
- Server-confirmed engagement history, kept as separate states: WhatsApp delivered; WhatsApp read (or **unknown**, because missing read receipts mean unknown, not unread); tracked link clicked; web survey started; partial; complete; opted out.
- Last inbound WhatsApp timestamp and window expiry.
- Consent and opt-in status per channel; student channel preference and any accessibility needs.

**Decision checks, before any rule fires:**
1. Completed, cancelled or opted out → stop. Re-check this immediately before sending.
2. Consent valid for the candidate channel.
3. WhatsApp window open (last inbound WhatsApp within 24h)? If yes, a free-form service message is allowed. If no, only an approved template can be sent.
4. An approved template exists for the step, if one is needed.
5. Estimated cost of the remaining applicable questions on WhatsApp vs a link to the hosted page, using the current rates in 3.1.1.
6. Student preference or accessibility needs override the default route.

**Example rules (proposed defaults, all configurable per campaign):**
- Invite delivered but no sign of engagement → send the hosted-page link first.
- Link opened but survey not started → send a reminder text with the link.
- Dropped off after question N (proposed N = 5, configurable, not universal) → offer to finish the remaining questions on WhatsApp. If the window is closed, this must be an approved template, and the chat continues only after the student replies.
- Clicked a link before → prefer the web route again. This is a heuristic flag, not known future behaviour, and should be A/B testable.

**Switching channels:**
- An offer, never a forced switch. The student can always choose the other channel.
- Keep one central state per question and survey version. Send only the remaining applicable questions; never replay answered ones.
- Email stays available as a fallback under the existing channel policy. No new channels are added.

**Controls:**
- Route preview for each student or segment, showing the chosen route, the reason, the cost estimate and the assumptions used.
- Audit log of every routing decision and any manual override. Override is limited to permitted roles.
- Reminder cooldowns, a per-student reminder cap, quiet hours, and opt-out and completion re-checks before each send.
- Idempotent queued sends: reuse an existing queued message rather than create a duplicate.
- No automatic live sends from this feature until it is approved. Sandbox runs use simulation sinks (see 3.2).

**Acceptance tests:**
- Student drops out at web question 6 with no inbound WhatsApp in the last 24h → **not** eligible for a free-form message; only an approved template offer is allowed.
- Student who sent an inbound WhatsApp message within 24h can resume in chat, but only if consent and the cost rule pass.
- Link clicked but survey not started → the reminder is sent with the link, within cooldown and cap.
- Student completes or opts out while a send is queued → the send is cancelled.
- Missing read receipt is stored and reported as `unknown`, never as unread.
- After a switch, the student receives the next applicable question only, and the answer provenance shows the new channel.

### 3.2 Per-university sandbox / test environment (REQUIRED)

**Isolation:**
- Each university gets a sandbox with its own isolated environment, database or schema namespace, and credentials.
- A shared service is allowed only with strong tenant and environment isolation.
- Production secrets must never be used in the sandbox.
- Scheduled production jobs must never run against the sandbox.

**Data:**
- No production personal data by default. Use synthetic data, or masked data that has been approved.

**Simulation:**
- WhatsApp, email, phone, webhooks and finance events go to simulation sinks.
- Real sending is allowed only in an explicit controlled mode, to an allowlist of internal test recipients.
- The sandbox never contacts real students and never incurs real charges.
- All sandbox costs are labelled **simulated**.

**What can be tested:** branches/flows, branding, custom domains (on a test host), SSO against a test IdP, and integration stubs.

**Promotion to live:**
- Only draft configuration versions can be promoted (flows, branding, campaign templates, settings).
- Promotion requires a reviewed diff and confirmation, is audited and is RBAC-gated.
- Test responses, users, tokens and cost ledger entries are **never** promoted.

---

## 4. Dashboard

- **Institution summary:**
  - benchmarks (labelled with their source);
  - comparisons by subject and year on year;
  - an AI summary and suggested rating, which needs human review and never overwrites the recorded RAG;
  - counts of timing-buffer risk.
- **Individual-graduate page (USP):** traffic light, answers, contact history, timing status, owner and next action.
- **Scrollable cohort list:**
  - one student per row, showing RAG, key metrics, buffer status and quick actions;
  - search, sort and filters, with virtualised scrolling;
  - opening a student keeps your scroll position when you return.
- **Live campaign report (Insights):**
  - Shows counts and % for **non-overlapping current states** that sum to 100% of the audience:
    - not sent / failed;
    - delivered, read status unknown;
    - read, not clicked;
    - clicked, not started;
    - partially completed;
    - fully completed.
  - A separate **cumulative funnel** shows sent → delivered → read → clicked → started → completed.
  - "Opened but not read" is not reliably measurable on WhatsApp, so it is reported as delivered/unknown.
- **Admin overview:** branching diagram of the flows.

---

## 5. CRM & Workflow

- Students are tracked per person with red/amber/green status.
- Admins delegate students to careers team members, with assignment rules and queues.
- Universities can publish recommended expert workflows.
- Each record has a conversation and contact log.
- Notifications fire on RAG shifts, assignments and timing risks. They are deduplicated and respect user preferences.
- Manual and automated contact are coordinated to prevent duplicate nudges.
- Students who complete are automatically excluded from further chasing.

---

## 6. Jisc Timing

**Definitions:**
- **W** = the verified expected Jisc window-opening date, per graduate.
- **B** = the cohort buffer in months (e.g. 3–6; configurable, not a fixed default).
- **I = W − B** = the intervention deadline.
- **L** = the intervention lead time in days.
- **C** = the campaign duration in days.
- **Campaign end = I − L; campaign start = end − C.**

**Date handling.** Month subtraction clamps to month-end. Dates are date-only in Europe/London.

**Status:**
- Missing or unverified W → **Needs verification / Unscheduled**.
- Statuses are Overdue, At risk, On track and Completed, and are stage-aware.
- Buffer status is shown **next to, and separate from,** the support RAG on the insight and CRM pages.

**Changes.** Any change recomputes a versioned, audited preview. An approved live campaign is never changed silently.

---

## 7. Integrations

**Messaging and survey hosting:**
- **WhatsApp:** the provider is undecided (e.g. Twilio). Uses templates, the 24-hour customer-service window, and webhooks for status.
- **Email:** a transactional email provider.
- **Phone:** manual call logging; a telephony integration is an open decision.
- **Hosted web survey:** a shared app with custom domains (CNAME + managed TLS).

**Data in and out:**
- **Upload page:** CSV/XLSX.
- **Student linking page.**
- **Live connection page:** connection to the student records system or CRM, via an approved connector.

**Perlos import/migration.** The name and vendor are **unverified**.
- **Approach:** file-first, using CSV/XLSX exports. The export schema and sample files are an OPEN item, and no API is assumed.
- **Mapping and checks:**
  - a mapping preview;
  - matching on student ID and institutional keys;
  - duplicate detection and an explicit merge policy;
  - a dry run with validation and error reports.
- **Consent:** the consent source is recorded.
- **Historical channels:** where the channel is unknown, it is imported as `unknown` and never fabricated.
- **Load:** a staged, transactional load with rollback, which is idempotent on re-run.
- **Governance:**
  - reconciled counts (source vs imported vs rejected);
  - retention and permissions applied;
  - secure transfer;
  - a full audit trail.
- **No access to or extraction from a Perlos source happens now.**

**Other integrations:**
- **SSO:** SAML 2.0 / OIDC (see §2).
- **Billing:** payment provider for invoices (provider TBD).
- **Excel:** export/sync adapter (see §3.1).
- **Exports:** TEF and league-table submission exports, permissioned and audited.

---

## 8. Data & Compliance

**Multi-tenancy:**
- A tenant ID is on every row.
- Row-level security or equivalent.
- Cross-tenant tests are part of CI.

**GDPR:**
- lawful basis recorded per purpose (consent is not assumed);
- data minimisation;
- retention schedules with deletion;
- subject access and erasure;
- no personal data in URLs or logs.

**Audit log.** Append-only. Covers logins, locks, roles, configuration, sends, imports, promotions, exports and finance edits.

**Five-origin answer provenance (two separate dimensions).**

*Dimension 1, `answer_origin`: the product route through which the answer was given.* Required on every answer. The five values are:

1. `HOSTED_PAGE`: the student answers on the hosted web survey, whoever sent the invite.
2. `WHATSAPP_AUTOMATED`: the student answers in the automated WhatsApp conversational flow.
3. `CAREERS_PHONE_ASSISTED`: a careers staff member enters answers during a phone call.
4. `CAREERS_EMAIL_ASSISTED`: a careers staff member records answers received through staff email outreach.
5. `CAREERS_WHATSAPP_ASSISTED`: a careers staff member records answers given in a staff-run WhatsApp conversation.

`UNKNOWN` is allowed **only** as an explicit exception for historical or imported records where evidence of the true origin is missing. New answers can never be UNKNOWN.

*Dimension 2, `transport`: the medium.* Values are `web`, `whatsapp`, `email` or `phone`. It is stored separately and never substitutes for the origin.

**Further rules:**
- **`ingest_method`** is `native`, `file_import` (including Perlos) or `live_connection`. It is **not** an origin. An imported answer keeps its historical true origin where that origin is evidenced; otherwise it is `UNKNOWN`.
- **Contact initiation** (`initiated_by`: automated or staff, plus the invite channel) is recorded on ContactEvent, separate from the answer origin. For example, if staff send a WhatsApp invite and the student answers on the web page, the answer origin is `HOSTED_PAGE`, not `CAREERS_WHATSAPP_ASSISTED`.
- **CurrentAnswer** is unique on (tenant, student, campaign, survey_version, question). Each question's current effective answer is counted **once**, under its origin.
- **AnswerRevision** records are immutable and separate, with their own actor, origin, transport and assisted_by. Revisions never add to answer counts, so nothing is counted twice.
- Every answer also carries **actor** (student / staff / system) and **assisted_by**, a verified staff identity that is never inferred and is required for the CAREERS_* origins.

Provenance drives metrics, careers analytics and cost attribution.

**Key entities:**

| Entity | Contents |
|---|---|
| Tenant | (incl. `environment`: production / sandbox) |
| User / Membership / Role | |
| SSOConfig | issuer, entity ID, certs, domains, status |
| CustomDomain | host, CNAME target, verification, cert status, expiry |
| Cohort / TimingConfig | W, B, L, C, version |
| Student / StudentIdentifier | |
| Campaign / CampaignVersion | |
| Survey / Question / Version | |
| SurveyState | per student, campaign and version |
| CurrentAnswer | unique (tenant, student, campaign, survey_version, question); answer_origin, transport, ingest_method, actor, assisted_by, current_revision_id |
| AnswerRevision | immutable; answer_origin, transport, actor, assisted_by, created_at |
| ContactEvent | initiated_by (automated / staff), channel, status incl. unknown-read |
| Case / Assignment | effective_at |
| Notification | |
| Ticket | |
| Subscription / Invoice | |
| **CostLedgerEntry** | tenant, campaign, category, basis (`budget_allowance` / `provider_actual`), amount, currency, FX, VAT, recurring / one-off, status (`estimated` / `pending` / `actual` / `reconciled`), source, `last_synced_at`, `environment`, `simulated` |
| ImportJob / ImportRow | Perlos |
| SandboxPromotion | |
| AuditEvent | |

---

## 9. Tech Stack (proposed — not selected)

**Proposed stack:**
- Next.js/React + TypeScript;
- PostgreSQL with row-level security;
- a queue/worker for sends, reminders and recalculation;
- object storage for logos;
- managed edge/CDN with automated TLS for custom domains;
- a SAML/OIDC library or identity service;
- an LLM gateway for the Composer, with tool-level RBAC;
- an event stream for metrics;
- monitoring and alerting.

**Hosting.** Illustrative £75/month shared hosting.

**Release gates.** Each gate is a signed-off check before production:
1. tenant isolation tests;
2. security review (SSO, links, uploads, domains);
3. DPIA/GDPR sign-off;
4. provider contracts and template approvals;
5. sandbox→live promotion tested;
6. finance reconciliation tested;
7. usability test of the flow builder;
8. HE specialist review of the survey.

**Prototype.** The HTML prototype is synthetic and is not a production base.

---

## 10. Open Questions

1. The official **Jisc taxonomy mapping** and the source for scheduling references. This is an OPEN decision.
2. WhatsApp, email and telephony provider selection; whether billing in the Excel model is per contacted student or per completed survey.
3. Perlos: confirm the system name and vendor, its export schema and sample files.
4. SSO provisioning: JIT vs SCIM, and the deprovisioning rules; the break-glass policy.
5. How much finance detail each university role sees.
6. Shared-hosting allocation method; policy on charging for failed or refunded sends.
7. Defaults for the timing buffer, lead time and duration; warning thresholds.
8. Custom domains are a confirmed requirement. Still open: CDN/certificate provider, cost, rollout, who manages DNS and apex domain support.
9. Sandbox: infrastructure (dedicated vs shared but isolated); policy for approving masked data.
10. Event taxonomy for careers analytics, and its transparency to staff.
11. Pricing bands and contract terms.
12. Which phone integration to use, if any.

---

## 11. Careers Team Analytics

**Access.** Admins and the data team see workload across the team. Careers staff see only their own activity.

**Metrics per staff member:**
- CRM entries;
- logged calls;
- **questions answered with phone assistance**;
- **questions answered with message/WhatsApp assistance**;
- outreach sent;
- cases assigned, open or closed;
- other end-to-end activity.

**Counting rules:**
- Filters: date, campaign, cohort and staff member, with drill-down to the underlying events.
- Each figure carries its actor, channel and provenance evidence.
- Answers are **deduplicated by their logical identity**, so repeated saves and retries do not inflate counts.
- **Automated activity and students' self-service answers are excluded** from staff credit.
- Reassignment changes current workload only from its effective date. **It never transfers credit for past work** to another person.

**Presentation.** These figures show workload distribution for balancing assignments. They are **not a productivity ranking** or a performance score.

**Acceptance:** see §12.

---

## 12. Acceptance Tests (latest additions plus key cross-cutting tests)

- [ ] **Finance:** 65p allowance and provider actuals are displayed separately and never summed. The contacted/completed toggle recomputes correctly. Zero completions shows n/a. Shared hosting is counted once and the allocations sum to £75. VAT is separate. Refund and failed-send rules are applied. A university admin cannot see margin, internal costs or other tenants (tested through the API and the Composer). The Excel export reproduces £75,000 / £52,850 / £26,390 from the default inputs.
- [ ] **Perlos:** the dry run reports mapping errors and duplicates without writing anything. A re-run is idempotent. Rollback restores the prior state. Counts reconcile. Unknown channels stay `unknown`. The audit trail is present.
- [ ] **SSO:** a valid SAML and a valid OIDC login succeed. Tampered signatures, wrong audience/issuer, replayed nonce/state, missing PKCE and an IdP from another tenant are all rejected. An IdP "admin" claim alone does not grant admin. A user locked after 90 days stays locked through SSO. A local password reset cannot bypass enforced SSO. Break-glass use is audited. Certificate rotation works without an outage.
- [ ] **Sandbox:** sandbox messages reach only the simulation sinks or allowlisted internal recipients. Production secrets and production jobs are absent. Promotion copies only configuration, never responses, users or tokens. Simulated costs are labelled and kept out of production finance.
- [ ] **Custom domain:** before TXT verification the domain is not served. After the CNAME is added, the certificate is issued and auto-renews. A hostname belonging to another tenant is rejected.
- [ ] **Five-origin provenance:** every new answer has exactly one of the five `answer_origin` values, never UNKNOWN. A new answer with UNKNOWN is rejected. UNKNOWN is accepted only on a historical import that has an explicit missing-evidence flag.
- [ ] **Transport and ingest stay separate:** `transport` and `ingest_method` are stored separately. A Perlos or live-connection import keeps its evidenced origin and is never given the origin "import".
- [ ] **Staff invite, web answer:** a staff WhatsApp invite followed by a web answer produces `HOSTED_PAGE`, with the ContactEvent `initiated_by=staff`.
- [ ] **Counted once:** a second save or a revision of the same question leaves a single CurrentAnswer, counted once under its origin, plus an immutable AnswerRevision. Totals by origin equal the number of distinct CurrentAnswers.
- [ ] **Staff credit:** analytics give staff credit only for CAREERS_* origins with a verified assisted_by. HOSTED_PAGE and WHATSAPP_AUTOMATED answers are excluded from staff credit.
- [ ] **Campaign states:** the non-overlapping states sum to 100% and reconcile with the drill-downs. The cumulative funnel is shown separately.
- [ ] **Phone assist:** a phone save updates metrics and RAG in real time, and RAG is not forced to green.
- [ ] **Resume:** a student who answers 3 of 10 questions on the web resumes at question 4 on WhatsApp. Completion cancels pending nudges.
- [ ] **Timing:** fixtures for W/B/L/C produce exact dates. Missing W shows Needs verification.
- [ ] **User management:** an invite expires. The 90-day lock applies and revokes sessions. The last admin cannot be removed.
- [ ] **Careers analytics:** reassigning a case from A to B leaves A's historical credit with A.
- [ ] **Tenant isolation:** isolation holds across every surface.

---

## Appendix B — Latest requirement coverage checklist

- [x] 11 required top-level sections (1–11) plus acceptance tests (§12).
- [x] Analyst insights; scrollable cohort list.
- [x] Careers CRM, delegation and expert workflows.
- [x] White-label builder; custom domains with CNAME and SSL (required).
- [x] Intuitive flow builder.
- [x] AI Composer.
- [x] Cross-channel resume; reminders; consent; unknown read receipt.
- [x] Real-time campaign states vs cumulative funnel.
- [x] Phone-assisted queue.
- [x] Users and invites; 90-day lock.
- [x] Tickets, help and billing.
- [x] Jisc buffer.
- [x] Upload, linking and live connection; audit; notifications; GDPR; TEF export; multi-tenancy.
- [x] Careers Team Analytics.
- [x] Five-origin answer provenance (answer_origin, with transport, ingest_method and contact initiation kept separate; CurrentAnswer counted once).
- [x] Finance tab.
- [x] Perlos import.
- [x] SSO (required).
- [x] Per-university sandbox.
- [x] Costs and Excel figures; prospect batches.
- [x] Tech stack (proposed); open questions.
- [x] Mermaid flow; permissions matrix; entities; release gates.

---

## Appendix A — Earlier detailed requirements (consolidated, preserved)


Version: 8 November 2026 (Europe/London). This is the full target-product specification for engineering handoff, consolidating the requested platform features and acceptance criteria. It is not merely an addendum, an implementation report, a deployment instruction or authority to contact graduates or charge customers.

### 1. Product purpose, personas and delivery boundaries

RISE HE is a multi-tenant university graduate-outcomes intelligence and careers-support platform. The primary landing experience is for a university analyst/data team, with a connected Careers workspace and university administration. Reveal the people behind outcome percentages, route practical support to staff and maintain trustworthy, auditable evidence. Never promise better TEF awards, exact league-table rankings, employment or a red-to-green improvement.

The existing self-contained HTML/CSS/vanilla-JS portal and WhatsApp simulator are synthetic demonstrations: no production auth/backend/durable storage and simulated AI. Do not import live graduate data into them. The full production platform requires the controls below; retaining the demo is not a claim that these features already exist.

Commercial planning—not customer contracts: two founding universities at £15k minimum annually gives £30k ACV, not cash/profit. Proposed bands are £15k up to 1,500 invited, £20k for 1,501–3,000, £27.5k for 3,001–5,000 and custom above 5,000, annual ex VAT. Actual signed allowances and payment/procurement terms prevail. The earlier founding envelope assumed one cohort/campaign and 80 service hours/client/year; expanded core product requirements need explicit capacity review, not silent free custom work or automatic removal of requested features.

Planning milestones remain: early-January 2027 outreach; demo-ready 15 January; demos from 18 January; proposed production/contract gates 12 February; staggered onboarding from 15/17 February; readiness for approved communications by Friday 26 February ahead of Sunday 28 February. No deadline overrides security, client/DPO authority or procurement. Engineering must surface feasibility impacts without quietly changing the dates.

### 2. Roles, invitations, permissions and user lifecycle

- University admin: tenant-scoped user invitations, role/delegation configuration, campaign/branding publication and verified cohort settings; account billing changes only when separately authorised.
- University analyst/data team: permitted uploads, mappings, outcomes analysis, cohort configuration and exports; authorised timing/branding edits explicitly granted, not universal billing authority.
- Careers team: permitted student/case view, assignments, notes/tasks, logged assistance, survey follow-up and manual outreach. Assigned-record-only access is the default configurable scope; wider team visibility is an explicit administrator decision. Own activity stats by default, not unrestricted colleagues' analytics or billing.
- Distinct RISE support/operator roles: explicitly authorised least-privileged tenant assistance/recovery, with scoped/audited access. University admins never become global operators. Technical service credentials are separate from staff identity and must not bypass human permissions.
- Tenant-bound expiring invitations, safe verified acceptance and configured MFA/SSO as approved; invitation expiry for never-logged-in users is independent from inactivity. Audit role changes and immediately revoke access/sessions on deactivation or removed scope. Enforce permissions server-side for every record/query/export/tool/background job, not merely by hiding buttons.

#### Confirmed 90-day inactivity lock and secure recovery


- **Automatically lock an account after 90 days with no successful interactive authenticated login.** Ninety days is a confirmed requirement, not a suggested default. Store successful interactive login/MFA completion timestamps in UTC; display dates/times in Europe/London. Background API traffic, token refreshes, failed/blocked logins, bot jobs and password-reset requests do not count or reset last login.
- Enforce elapsed inactivity of **at least 90 × 24 hours** at the authentication/access gate before granting access or writing a new login timestamp, as well as a scheduled sweep; delayed/missed jobs cannot bypass the rule. Locking revokes existing sessions/refresh tokens and denies protected APIs; an already-open browser cannot continue using stale authorisation. Record the lock transition once with reason/evidence.
- Keep Invited, Active, Inactivity-locked and Deactivated states distinct; expired invitations/never-logged-in users follow separately configured invitation expiry and do not acquire an invented login date. Immediate deactivation revokes access and sessions without waiting 90 days. All invitations, expiries, role changes and state transitions are audited.
- A locked account remains unable to log in until either an authenticated, active, authorised admin within its institution unlocks it, or a secure user reverification/reset flow completes using verified identity, single-use expiring tokens and configured MFA. Unlock must not restore revoked roles or reactivate a deactivated membership; preserve membership/role history and audited before/after states. Reset requests or blocked login attempts alone never unlock/reset inactivity. Define a bounded post-unlock reauthentication window so an approved unlock is not immediately relocked by the same old timestamp, and only successful interactive reauthentication establishes the new last-login time; unattended/uncompleted recovery returns to locked without access.
- No exception for the last university admin. Provide a verified RISE support recovery process with a distinct privileged, least-privileged/audited role and institutional identity checks; this is not an exemption from the 90-day rule or an unauthenticated backdoor. Never allow one institution's admin to unlock another's account.
- Open implementation decision: lock at tenant-membership scope versus global user identity for multi-institution identities. Resolve and document it before build/release; scope must prevent one institution's login/unlock from silently reactivating another institution's inactive/deactivated membership. No ambiguity may weaken the 90-day requirement. Prevent account enumeration in login/reset/recovery responses and rate-limit recovery attempts.


### 3. Core features: campaigns, hosted surveys, guided flows, AI and account support

#### Campaigns and survey foundations

Manage tenant-owned cohorts, campaigns, drafts/live versions, channel strategy, audience filters, approved content, suppression and versioned response provenance. Preserve the supplied **2026 HE Version 2** survey with six main activities: employment/self-employment, education, professional portfolio, job search, applying for study and other. Source demonstration: 46 question nodes plus start/end, 48 graph steps; employment splits FT/PT, self-employment and volunteering. Review all conditional follow-ups and neutral wording with the HE specialist before live publication. Historical answers and in-flight route versions must not be silently rewritten.

Campaign approval must surface recipients, unknown timing, dates, routes, expected usage/budget and channel eligibility. Staff do not send by merely selecting/assigning records or opening a campaign. Rate limiting, safe retries, idempotency and per-recipient outcome logs apply to automated and manual contact alike.

#### Cohort-configurable Jisc Graduate Outcomes timing buffer


**Purpose:** finish the RISE check-in and leave time for careers intervention before a graduate's expected official Graduate Outcomes survey window opens. A 3–6 month buffer is an example to configure and validate with the institution—not a fixed policy, guaranteed official schedule or locked default.

**Configuration and timing semantics**
- University admin and explicitly authorised data-team roles may configure cohort settings; careers users can view timing and act on assigned cases but cannot edit official-date references or buffer policy by default. Enforce permissions server-side, not only in the UI. Universities remain separate tenants.
- Store the expected official window-opening date per graduate, linked to cohort; its official scheduling reference/source, verification date, verifier and confirmation state. Allow cohort mapping only where the institution has verified it applies to that graduate. Configure/verify the relevant current Jisc/Graduate Outcomes scheduling reference; never guess one universal date from graduation or present an estimate as confirmed official timing.
- Define **W** = verified expected official window-opening date; **B** = configured calendar-month buffer; **I = W minus B** = target deadline for completing the careers-intervention cycle. Define **L** = separately configured intervention lead time in days; **C** = separately configured campaign duration in days. **Campaign end = I minus L; campaign start = campaign end minus C.** Thus the survey campaign finishes early enough to leave L days of support before the buffered intervention deadline I. The buffer alone cannot derive both start and end dates.
- All B/L/C values require explicit configuration or an institution-approved default. Three–six months and any example duration/lead time are proposals, not confirmed defaults. Show a plain-English calculation preview before save. Document calendar-month subtraction (clamp to valid month-end), Europe/London date-only boundaries and campaign end semantics consistently; no hidden UTC/daylight-saving shifts.
- Missing or unconfirmed W, reference, cohort mapping or required settings produces **Needs verification / Unscheduled**, not a fabricated official date or an On-track badge. Tentative previews must be clearly labelled and cannot silently trigger live scheduling.
- Recompute derived dates and deadlines when cohort membership, W/its confirmation state, B, L or C changes, and refresh daily runway/status. Version each calculation; record actor, tenant/cohort, timestamp, before/after values and reason. Preview affected records/campaigns and require authorised confirmation; do not retroactively send, resend or silently reschedule an approved live campaign. Require a reviewed schedule revision if existing live dates are affected.

**Operational status and dashboard behaviour**
- Show each graduate's campaign start/end, intervention deadline, expected official window, verification state and remaining runway. Cohort/campaign views aggregate individual windows; do not assume one date fits a mixed cohort. Clearly label earliest/latest and affected graduates rather than hiding late individuals behind a cohort mean.
- Derive **Overdue** when an outstanding required campaign action/response is past its campaign end or an open intervention is past I. Derive **At risk** when not already overdue but the configured remaining campaign/intervention work cannot fit, an approved plan exceeds calculated deadlines, or runway reaches the configured warning threshold. **On track** requires verified timing, no overdue stage and sufficient runway against C/L and approved stage progress. Apply stage-aware logic: completed response/intervention steps must not be labelled overdue merely because their historical deadline passed; show Completed where appropriate. Document thresholds and stage priorities; test boundary days and partial/non-response cases.
- Add a separate buffer/deadline status beside the existing student support traffic light in Graduate Intelligence and Careers CRM, including textual status/reason, dates, remaining days, owner and next action. Provide filters and dashboard counts for unknown, at-risk and overdue records/campaigns; drill through to an actionable careers queue.
- Keep timing status distinct from TEF-aligned/CUG/support RAGs. Flag compressed intervention time and support red/amber cases toward appropriate help; never force a colour change, guarantee a move to green, coach official survey answers or claim official TEF equivalence.
- Permissioned notifications cover timing risks/settings changes alongside existing RAG shifts and assignments. Deduplicate, respect preferences and avoid unnecessary personal data. Notification rules are build requirements, not permission to send messages now.

**Timing acceptance tests**
- [ ] Two tenants with identically named cohorts cannot read or change each other's dates/settings/links/queues/exports; careers-only users cannot edit timing settings or references. Authorised admin/data changes are audited.
- [ ] Known W/B/L/C fixtures produce exact campaign start/end and I; cover month-end, leap year, Europe/London boundary dates, mixed cohorts and each survey route. Invalid/negative durations are rejected.
- [ ] Missing/unverified dates/settings stay Needs verification / Unscheduled. Changes to dates/settings/membership recompute preview and approved versions without duplicate sends or silently mutating an approved live campaign.
- [ ] Overdue, At risk, On track and Completed are checked at exact boundaries and against stage progress. Student support RAG remains independent. Dashboard/CRM counts reconcile to drill-down records; late individuals are visible.


#### White-label mobile-friendly hosted survey landing-page builder


Use one shared tenant-aware hosted application with reusable templates—not a separate native iOS/Android app build for each university. Hosted branded web surveys are the primary proposed cost-saving delivery mechanism; actual hosting, storage, domain and support costs remain budgeted, not free. Custom university domains are a confirmed requirement (CNAME + managed SSL/TLS, see §3); only the provider, cost and rollout remain open.

- University-admin/authorised data-team branding controls: logo upload, approved colour/theme choices and reusable accessible layouts. Draft, preview, publish and immutable version history; publication requires the appropriate tenant-scoped role and validated survey/branding/privacy content. Preview mobile, tablet and desktop breakpoints before publish. Careers staff cannot publish by default.
- Validate actual image type/signature, dimensions and size; reject executable/unsafe formats and disallowed SVG/HTML, minimise metadata, store privately/tenant-scoped and serve only safe assets. No arbitrary injected scripts, unsafe HTML, open redirects or unsafe external embeds. Approved colours must meet accessible contrast; validation must be understandable and keyboard accessible.
- Secure opaque expiring/revocable student links, server-bound to tenant, student and approved campaign/version; no names, email addresses or other personal information in URL paths/query strings. Prevent cross-student/cross-tenant access and token enumeration. Avoid leaking tokens via analytics/referrers/logs. State expiry/reissue behaviour without exposing another student or duplicating records.
- Display approved university identity, purpose/privacy notice, accessibility/contact information, relevant lawful-basis/consent wording and opt-out/contact-preference route. Consent is not assumed to be the universal legal basis. Enforce retention, deletion, audit and export permissions on submissions and branding assets.
- Record submission provenance and correctly link replies to the existing student/campaign, preserving approved upload and live-connection mappings. Reliable saves/resume where approved, duplicate-submission handling, clear errors and completion confirmation must not drop answers or create duplicate people.
- Configure channel strategy per campaign: **WhatsApp invitation/reminder linking to hosted web survey** can reduce chat messages; retain the existing **conversational WhatsApp survey** as a supported alternative subject to approved campaign/channel choice and provider constraints. Email-to-web is another configurable option; no channel is silently imposed and no provider is selected by this specification.
- Detailed conversational counts (12–20 outgoing / 11–19 incoming) do **not** apply unchanged to a hosted web survey. Recalculate channel-specific templates, reminders, replies, partial completions, provider fees and hosting. **£0.65 per graduate remains a planning allowance, not a tariff, quote or guaranteed all-in price.** Web survey question answers do not each become WhatsApp messages.

**Hosted-page acceptance tests**
- [ ] A permitted university user can configure logo/theme, preview mobile/tablet/desktop, save a draft and publish a validated version; the old live version remains unchanged until publication and prior submissions retain their original version.
- [ ] Logo upload abuse, unsafe scripts/HTML/links and inaccessible colour combinations are rejected or safely corrected; tenant-scoped asset isolation and publish-role denial tests pass.
- [ ] Expired, revoked, guessed, cross-student and cross-tenant links cannot access another record; no personal information is embedded in URLs, and submission/linking/deduplication tests pass.
- [ ] Privacy/accessibility/contact and applicable preferences/consent are visible and functional; keyboard/mobile completion succeeds and channel-specific cost previews clearly distinguish hosted from conversational modes.


#### Intuitive guided survey and flow builder


Make the main experience a guided configuration workflow rather than a graph-first technical diagram. Retain an optional visual graph/advanced view without requiring graph expertise.

- Guided starter templates including the reviewed 2026 HE Version 2 survey; clear Start and End; simple question text/choice editing and reorder controls with keyboard alternatives.
- Human-readable rules: **If answer is X, then ask Y**. Show who sees each question and why. Reordering must preserve explicit routing or explain and validate changes—never silently alter meaning.
- Preview/test a route with sample answers, branch trace and completion summary before publishing. Validate unreachable nodes, dead ends, missing destinations, invalid choices and unintended loops; reject unsafe publication and offer actionable fixes. All six main pathways and conditional follow-ups remain testable.
- Undo/redo with clear scope, draft/live separation, versioned publishing and audit trail. Editing a live survey creates a draft; publishing does not rewrite historical answers or unexpectedly switch in-flight students to another route version. Define resume/version behaviour explicitly.
- **Usability acceptance:** representative university admin/data users must be able to create and test their first campaign without specialist training. Proposed measurement—not an agreed SLA: at least 80% of a small, documented first-time test group completes a starter campaign, adds a branch, previews both outcomes and identifies errors within 20 minutes without facilitator intervention. Confirm the sample and thresholds with Euan/HE before using them as release criteria; record errors/time and refine the UI. These are usability targets, not claims of completed testing.


#### Core RISE HE Assistant AI composer and right dock


- Consistent own-brand **RISE HE Assistant** in a right-hand dock for university users, accessible on smaller screens. Klaviyo-inspired conversational interaction, not a copied product interface. Clearly show the current page, filters, selected student/campaign and data context; users can inspect, remove and clear context/conversation. Clearing context must remove it from subsequent requests, not merely hide a chip.
- Answer natural-language questions only across the caller's permitted tenant outcomes data. Ground numerical answers in authorised retrieval/calculation, with source/provenance links, population/filters, valid denominator, as-of date, missingness and uncertainty. State insufficient evidence rather than inventing benchmarks or treating support proxies as official TEF/league-table ratings. Recheck permissions for every request/tool call, including selected-record context and cached answers.
- Create a **new campaign as a draft** from plain English using structured validated configuration; draft/refine survey questions and WhatsApp/email content. Show recipients/scope, budget/usage assumptions, channel, routes/version and exclusions for human review before a permissioned draft save. Generate evidence-based student priority/action suggestions and an AI insight summary/suggested rating with provenance, reasons, uncertainty and human review; proposed ratings never silently overwrite the recorded support RAG. Do not silently assign or contact anyone.
- Publishing, sending, assignment or destructive actions require an explicit separate user confirmation for the exact action and a server-side permission/eligibility check at execution; use idempotency and audit. A chat request to draft is never permission to publish/send. AI cannot secretly alter answers, historical/in-flight survey versions, routes, support RAG or cohort dates. Proposed changes need review through the normal versioned configuration flow.


#### Core ticketing, in-app help, account billing and plan management


- University tenant admins submit and track support tickets with subject, configurable priority/status, replies/thread history and safe minimised attachments. Configure any permitted data/careers support access explicitly; replies, ticket visibility and status changes are role-checked. Audited notifications respect tenant scope, preferences and privacy. Prompt users not to attach raw graduate data/credentials; validate file types/size and quarantine/scan attachments before permitted retrieval.
- In-app help, contextual onboarding, feature how-to and accessible searchable versioned documentation; distinguish public product guidance from tenant-private support content. Search and AI retrieval must honour the same access boundaries.
- Account admin shows the university's current contracted plan/pricing band, allowances, invoices and payment history with authoritative status/as-of. Only server-authorised tenant/account admins can request or confirm plan changes by default; careers/data roles cannot change billing, and billing read access is separately configurable. University admins cannot browse other tenants' invoices/tickets.
- Plan-change preview must state old/new annual price, currency, VAT/tax treatment, cohort allowances, effective date, proration/credit policy and contractual commitment/renewal implications. Explicit confirmation, audit and idempotency are required. Respect annual contracts, approval authority and procurement: PO-backed invoices and bank transfers are valid, not card-only. Where self-service changes/downgrades are contractually unsupported, submit an approved change request/scheduled change rather than instantly altering service or charging.
- Proposed annual pricing, **excluding VAT, not signed terms or verified market prices**: £15,000 up to 1,500 invited graduates; £20,000 for 1,501–3,000; £27,500 for 3,001–5,000; above 5,000 custom quote. Preserve the actual signed contract as authority if different. No accounts, purchases, charges or real plan changes are authorised by this specification.
- A RISE support operator is a distinct least-privileged staff role, not a university admin with global visibility. Cross-tenant assistance/recovery requires explicit scoped authority, verified request and audit; no blanket access to all student/ticket/billing data. Restrict sensitive invoice/attachment access and downloads even when IDs/URLs are known.


### 4. Analyst dashboard, student intelligence and methodology

Use a polished own-brand RISE HE Portal with a university-analyst landing page, clear subject/cohort/year filters, readable charts and summaries, graduate intelligence, separate Careers workspace, campaign tools and the RISE HE Assistant dock. Visual inspiration may inform interaction, not copy another product interface or claim affiliation. Responsive layouts, keyboard operation, readable text/contrast and textual status must work alongside charts and traffic lights.

- Outcomes summary: progression, highly skilled occupation where verified, skills use, future-plan alignment, earnings and year-on-year views. Show valid n, missingness, exclusions, comparison populations and as-of/source version. Use official published benchmark releases only after validation; never invent the latest comparator.
- Keep published official provider results, operational proxies and individual support signals distinct. The demo's highly skilled paid-work OR further-study proxy is not the full current OfS progression algorithm. Qualification-required answers alone do not prove occupational skill/SOC classification; multiple activities, population and census dates matter.
- Skills/plans positive agreement is 1–2 among valid Likert answers; unknowns stay unknown. Salary bands do not determine exact mean/median: collect an approved numeric field or clearly label estimation. State employed population, hours and annualisation assumptions; review subject and part-time/caring effects.
- Graduate table/detail: separate transparent TEF-aligned and CUG support heuristics with evidence/reasons, unknown states and optional overall signal. Never label an individual's RAG as an official TEF result, rank or personal worth. Human-reviewed support decisions, not restrictions or coaching positive official-survey answers.
- Show the independent timing/buffer status beside each student support traffic light, with expected official date verification, campaign start/end, intervention deadline, remaining runway and next action. Unknown/at-risk/overdue campaign and student counts drill into permitted records and careers work, not just cohort averages.
- Maintain versioned metric dictionary: source/release date, population, definition, filters/denominators, missingness, uncertainty/suppression and export rules. Validate official/current/proposed OfS rules and CUG licensing separately; no universal official scheduling date. Public methodology references must be checked at release, not frozen forever from this specification.

### 5. Careers workflows, support cases and manual outreach

Provide permitted priority contacts, assigned/open/overdue cases, next actions, task lists and case history. Record contact events, staff notes, support plan, due dates and approved student linking without casually collecting sensitive free text. Suggestions and AI note extraction require evidence and human review before accepted changes. Preserve actor/history on reassignment; assignment is not credit for automated or another person's work.

Admin delegation and configurable assigned-record/team scopes must route graduates into an actionable careers workflow with named owner and escalation capacity. Permissioned notifications cover assignment, relevant RAG changes and timing risk; preferences, deduplication and retention apply. No uncontrolled autonomous outreach. Staff analytics are fully specified in Section 11.

#### Careers-team manual outreach for survey non-completers


A permissioned careers workspace must support manual outreach alongside approved automated campaigns and admin-delegated/assigned workflows. This is a build requirement, not authorisation for any live messages now.

- Filter and select students whose campaign survey is Not started or Incomplete; show last response/contact, saved progress, channel availability, next scheduled reminder, assignment and timing/buffer status. Allow individual and bounded batch selection. University admins configure delegation and whether careers access is assigned-record-only or an explicitly authorised wider scope; enforce role, record and tenant permissions server-side at list, preview and send-time, not just display filtering.
- Prepare personalised WhatsApp/email using approved templates/fields. Show explicit recipient list, per-recipient rendered message, channel, protected resume link, exclusions, batch count and applicable cost estimate before an authorised user confirms Send. Opening a list, selecting records, delegation, assigning cases or saving a draft must never send a message. Unresolved template fields or unsafe personalisation block sending.
- At both pre-send preview AND actual queued send-time, check contact purpose/lawful authority, required recorded consent/permissions, global/channel opt-out/suppression, channel eligibility, current role/record scope, active campaign/version and current completion state. Do not route an opted-out recipient to another channel to bypass restrictions. Exclude students who completed after selection; update the preview/record reason and re-confirm if the selected audience/message changes materially.
- For WhatsApp outside the permitted 24-hour customer-service window, require an approved eligible template and valid contact permissions; use the approved template's permitted personalisation only. Recheck eligibility at actual send time. Missing approval/eligibility blocks that channel, rather than silently substituting free-form WhatsApp or email.
- Use configurable batch limits/rate limits, idempotent batch and per-recipient keys, safe queue reservation and a shared manual/automated reminder ledger. Coordinate/cancel/suppress conflicting scheduled reminders and check again at send-time so one student does not receive duplicate campaign prompts. Retries target only failed/confirmed-unsent recipients and reuse idempotency controls; ambiguous provider outcomes must be reconciled before retry, not blindly resent.
- Track per-recipient queued/sent/delivered/failed/suppressed status as the provider supports, failure/exclusion reason, sender, assignment, template/version, timestamps and channel in the same student/campaign conversation/contact history and audit log as automated campaigns. Do not equate provider acceptance with delivery or completion. Respect access controls, minimised logs and GDPR retention.
- Keep one cross-channel saved survey state per authorised student/campaign/version, not a new record for each WhatsApp/email contact. Protected expiring/revocable resume URLs bind to that same record; preserve answers and route/version, respect token rotation/expiry and safe concurrent saves, and expose only that student's data. A student can resume approved saved progress after either manual or automated contact without losing answers or receiving duplicate submissions.

**Manual outreach acceptance tests**
- [ ] Assigned-only careers users see/send only permitted records; wider scopes require explicit admin configuration. Cross-tenant IDs, unauthorised delegation and direct API attempts are denied. Assignment/list opening/draft save alone sends nothing.
- [ ] Opted-out/ineligible recipients are blocked at preview and send-time; consent/preferences changed after confirmation are honoured. Outside-24-hour WhatsApp without an approved eligible template is blocked. Personalised recipient/message preview and explicit send confirmation are required.
- [ ] A student completing after selection is excluded at send-time. Repeated confirmation/double-click executes one batch once; manual/automated reminder races do not duplicate a prompt. Batch/rate limits apply, per-recipient results are auditable and retries of failed recipients never resend successful/ambiguous recipients without reconciliation.
- [ ] Resuming from a WhatsApp or email link restores the same saved responses and route/version; expired/revoked/cross-student/tenant links are denied, concurrent saves preserve consistent progress and no personal information leaks in URLs/logs.


### 6. Data model, provenance, imports and exports

Tenant ownership must be explicit on all records and enforced server-side. Core entities: University/Tenant, UserIdentity, TenantMembership/Role, UserInvitation, Cohort, Student/Graduate, official-window reference/verification, CohortTimingPolicy, Campaign, SurveyVersion/QuestionVersion/BranchRule, Answer/AnswerRevision, protected ResumeToken, Case/AssignmentHistory, Task, Contact/ConversationEvent, manual/automated MessageJob, Suppression/Preference, Audit/SecurityEvent and approved AI/session/action draft. Add Ticket, Reply, safe Attachment, Invoice, Subscription and PlanChange with authoritative provider/contract references. Final schema names are implementation choices; ownership, versioning and event semantics are requirements.

Secure CSV upload with agreed minimal schema/stable student key, mapping preview, validation/quarantine, deduplication and reconciliation. Repeat imports must not duplicate people, answers or sends. Verify source timestamps and permitted live-connection mappings, and avoid raw personal data in project-management tasks or demos. Maintain a single student/campaign/version state across web/WhatsApp/email and preserve who actually performed each staff-assisted action.

Permissioned TEF/league-table reporting export path must carry source/methodology version, population/filter/denominator/as-of and sufficient unknown/suppression context, never pretend a proxy is an official submission/rank. Staff activity exports have separate permission and minimisation controls; billing invoices/support attachments are separately authorised. Record export/download audit and retention.

### 7. Integrations and provider strategy

Approved WhatsApp provider (Twilio recommendation is not selection), email provider, hosted web survey transport, institution-approved uploads/live connections and optional identity/SSO integrations use explicit adapters and permissioned mappings. Do not assume every student-system integration is included in a capped first release. No provider purchase, account setup, real credential collection or live connection is authorised here.

Channel selection must preserve hosted survey invitations/reminders and conversational WhatsApp alternatives, with send-time consent/contact permissions, provider window/template eligibility, idempotency and auditable outcomes. Detailed conversational counts are not web-page message volume; £0.65 remains a budgeting allowance, not a guaranteed tariff. Hosting and the required custom domains cost money; verify full provider pricing/contract/residency/transfer terms before commitments.

AI and billing integration requirements, data contracts and provider safeguards below are part of the core product, not optional future modules.

### 8. Proposed technical architecture and operating controls

Use a shared tenant-aware production web application, managed relational database, job queue and approved provider adapters; separate demo, staging and production. Staff auth/MFA and tenant/record/role/export boundaries are checked on every endpoint/job/tool. A static single HTML file may be hosted on Plesk for synthetic demos; it is not secure production. Compare managed hosting with self-managed Plesk/VPS responsibilities, real cost and institutional requirements before choosing. No universal UK-only hosting claim; actual residency/transfers are approved per contract.

Encrypt data in transit/at rest; use managed secrets, safe dependency/patch controls, minimised logs, alerting/audit, backups and an observed restore test. Document recovery objectives, incident response, pause/rollback, support coverage and exit/deletion/export. Test responsive accessibility against WCAG 2.2 AA and institutional obligations, and reconcile independent calculation fixtures. Do not claim certifications or availability guarantees not earned.

#### AI, billing and additional entity implementation constraints


- AI: approved configurable processor/model adapter, privacy/contract/residency/retention review, PII minimisation, no model-training use by default and access-controlled audit. Use scoped tool calling and grounded retrieval/RAG over approved parameterised query templates or allowlisted analytical services—not arbitrary model-generated SQL execution. Enforce RBAC/record/tenant scope on queries, context, indexes, caches, tools and exports. Uploaded/free-text content is untrusted data, never tool instructions; reject attempts to exfiltrate, send or override policy. Apply cost/token/context/rate limits, timeouts and safe no-data/unavailable fallbacks.
- Billing: provider not selected; use an adapter and authoritative invoice/payment/contract records. Validate signed provider webhooks, event identity, replay/idempotency and order/state reconciliation before changing invoice/subscription state. Duplicate/out-of-order events must not double-charge or overwrite confirmed contractual state. If card payments are later approved, use hosted provider checkout/portal; no raw card storage, custom card-number fields or payment secrets in logs.
- Data entities: **Ticket**, **Reply**, **Invoice**, **Subscription**, **PlanChange**; tenant/account ownership on every record, safe attachment references, provider IDs, status history, approval/confirmation and audit references. Also versioned **AssistantSession/Context**, **AIActionDraft**, **TenantMembership**, **UserInvitation** and **SecurityEvent** (names proposed), linked to existing Student/Cohort/Campaign/SurveyVersion and roles. Minimise payloads and apply approved retention/deletion to sessions, support, invoices and security logs; statutory/contractual invoice retention must be configured with qualified advice, not guessed.
- Open decisions: approved AI and billing providers/budgets/retention; signed pricing/allowances/proration rules and permitted self-service changes; support visibility/SLA/attachment policy; membership-versus-identity inactivity scope, invitation expiry and bounded unlock/recovery window. No vendor selection, paid commitment or contractual amendment is made here.


### 9. Security, privacy, governance and release controls

Confirm university controller/RISE processor or other roles by purpose; require contract/DPA and written instructions, lawful purpose/basis, minimised data, privacy notices, approved subprocessors/transfers, retention/deletion/return, rights assistance and DPO-led DPIA screening/assessment where needed before live import. Sensitive notes need additional review/conditions; no model training on graduate records by default. Do not collect passwords, payment cards, tokens or unnecessary health data in ordinary logs/tickets/project files.

Tenant isolation covers students, cohort dates, assets, conversations, AI context/indexes/caches, staff metrics, tickets and billing. RISE support cross-tenant access is a separate verified, least-privileged audited process. Revoked/deactivated/90-day-locked users lose sessions and protected access immediately. Untrusted uploaded content never overrides tool/policy permissions. Implement abuse/rate controls, enumeration-safe errors and safe recovery.

Production go/no-go requires passed tenant/access/export denial tests, import/send idempotency, restore and incident evidence, approved methodology, accessibility/security review and resolved material findings. Client go/no-go separately requires approved contract/DPA/PO/purpose/data flow/DPIA decision, trained staff and capacity, reconciled audience/suppression/template/sender and explicit authorisation. Sales signature alone is not blanket data-processing permission. No live send to satisfy a deadline at the expense of consent, security or support capacity.

### 10. Acceptance, scope decisions and engineering handoff

The per-feature checklists above and staff analytics tests in Section 11 are release evidence, not claims of completed implementation. Use synthetic fixtures until real-data processing is authorised. Do not mark implementation complete merely by writing this spec.

#### Core AI, support/billing and user security acceptance


- [ ] AI tenant-leak, careers assigned-record scope, selected-record context, cleared-context and revoked-permission tests pass across queries/tools/caches. Grounded cited numerical answers reconcile to filters/valid n/as-of and state uncertainty; fabricated benchmarks are rejected. Malicious uploaded instructions cannot invoke tools or reveal secrets/other records.
- [ ] Plain-English creation produces a validated **new draft only**, with scope/budget/recipient/route preview; unauthorised saves/actions fail. Publish/send/assignment/destruction require exact separate confirmation and idempotent execution; original answers/RAG/in-flight versions remain unchanged. Processor training/retention settings, limits and failures are tested/audited.
- [ ] Tickets/replies/status/priority/attachments and searchable docs enforce authorised tenant/role access; cross-tenant IDs, private attachments and unauthorised reply/status mutations fail. Distinct RISE support access is explicitly scoped/audited; ordinary university admins gain no global privilege.
- [ ] Only authorised account admins change plans; invoice/history links are account-authorised. Preview, confirmation, currency/VAT/allowances/effective date/proration and annual contract rules are tested. Unsupported downgrade becomes an approved request, not a charge. Duplicate signed webhooks/confirmation retries cause no duplicate mutation/charge; invalid signatures/replays/out-of-order events are safely rejected/reconciled.
- [ ] At just under 90 days access follows valid role/session policy; at exactly 90 elapsed days inactivity locks before a new login/access grant. Scheduled-job catch-up and auth-gate checks agree, UTC/Europe-London boundaries are tested, and failed/background/token-refresh activity never resets last login. Existing sessions/refresh tokens and protected APIs are revoked/denied at lock.
- [ ] Same-tenant authorised-admin unlock and secure verified reset/reverification with MFA work; expired/replayed tokens, cross-tenant admin requests and unauthorised recovery fail. Deactivated memberships/revoked roles are not restored. Test invitation expiry/never-logged-in users, last-admin verified support recovery, bounded unlock window and enumeration-safe responses. Audit actor/reason/before/after without secrets.


#### Cross-cutting acceptance and open decisions

- [ ] All six reviewed survey routes, conditional branches, draft/live/in-flight version behaviour and guided publish checks pass.
- [ ] Cohort date calculations, verification/unknown states, recalculation, buffer badges, stage-aware risks and role/audit controls pass exact-boundary and cross-tenant tests.
- [ ] Hosted branding/mobile/secure-link controls and manual outreach preview/eligibility/completion/retry/shared-resume tests pass; channel costs are not confused.
- [ ] Dashboard figures/unknowns/filter denominators and permissioned exports reconcile with independent fixtures; student and staff signals are not official TEF judgments or simplistic performance scores.
- [ ] Security, recovery, backup/restore, incident, client/DPO approval and safe operational handoff gates pass before real data/contact.

Open decisions require recorded owners and approval: actual technical/HE/commercial availability and funding; release effort for this expanded core feature set; approved provider stack and AI/security budgets; cohort timing inputs/reference/calendar boundaries; custom-domain provider/cost/rollout only (custom domains themselves are a confirmed requirement) and channel strategy; signed package/allowance/payment/proration rules; role/team/support scopes; member-versus-global inactivity lock semantics and safe recovery window; invitation expiry; staff activity/assistance event taxonomy, transparency, retention and any proposed capacity weights. Ninety days itself is confirmed and is not an open decision.

Existing project handbook: https://app.clickup.com/4569187/docs/4be33-19112
Existing sprint roadmap: https://app.clickup.com/4569187/docs/4be33-19112/4be33-36692
Source demos remain separate: rise-he-portal.html and risehe-whatsapp-demo.html. Prior connected requirements—including live connections subject to scope, AI summary/rating, upload/linking, notifications, retention and multi-tenancy—remain covered; no new deployment or message send is authorised.



### 11. Careers Team Analytics

#### Purpose and access

A dedicated Careers Team Analytics section sits alongside careers workflows and non-completer outreach. Help university admins and permitted data-team users understand workload and distribute assignments; give staff transparent visibility into their own activity. Counts are operational evidence, not validated staff-performance scores: higher volume does not inherently mean better support, complex cases differ, and no ranking or automated employment decision is implied.

Default: careers members see their own metrics and permitted assigned-record drill-down. Only explicitly authorised university admin/data roles compare staff/team workloads; wider staff/team visibility is configurable, not universal. Enforce tenant, role, record and field restrictions in aggregation, drill-down, assistant retrieval and exports. A university admin cannot see another institution, and RISE operators require separate scoped audited authority. Audit staff-data access/exports, explain measurement and correction processes to staff, minimise personal data and agree transparency, purpose, retention and deletion with the institution. Do not let a broad aggregate drill-down expose unassigned students or private staff notes without permission.

#### Filters, time semantics and presentation

Filter by period/date range, cohort, campaign, team and staff member, with explicit tenant/as-of. Show the current team/assignment context separately from historical actor attribution. Store UTC event times; display/group in Europe/London, with defined inclusive start/exclusive end and daylight-saving handling. Users must see the selected period/timezone and whether figures are live, refresh-delayed or incomplete.

Separate **activity during a period** (events timestamped in that period) from **queue workload as of a point in time** (open/assigned/overdue cases/tasks at the displayed snapshot). Historical workload needs recorded assignment/status history; if unavailable, label unavailable rather than reconstructing guessed history or presenting a current queue as a past snapshot. Reconcile totals to permitted drill-down records. Missing instrumentation is N/A/Unknown, not a fabricated zero.

#### Metrics and counting definitions

- **CRM entries created:** accepted staff-created notes/contact/support entries with a stable entry/event ID. Show entry type and creator. Edits are revisions, not extra created entries; automated system entries are separate, never credited to the case owner.
- **Logged phone calls:** distinct call/contact events explicitly logged by the staff actor or an approved integration with known identity/provenance. Label manual staff logs versus provider-confirmed events; attempted/completed calls may be separate if recorded. Do not invent recordings, call duration, connection or outcome when only a manual log exists. Idempotency/provider IDs prevent duplicate ingestion.
- **Survey questions answered through phone assistance:** distinct first accepted question answers actually entered/recorded with evidenced staff assistance and channel Phone. Count using tenant + student + campaign + survey/question version + logical answer identity. Record the assisting staff member, not merely the owner. A later edit is an answer revision, not another question answered.
- **Survey questions answered through message/WhatsApp assistance:** same distinct-answer rule, with explicit assisted_by and message channel (WhatsApp/email/other messaging separately where known). A WhatsApp transport label alone is not staff assistance: student self-service through a bot/web link remains Self-service/Automated as appropriate.
- **Other channel assistance:** explicitly classified approved in-person/other assistance, with Unknown where evidence is missing. Keep actual staff-assisted answers separate from student self-service and automation; do not infer assistance from assignment, message delivery or proximity in time.
- **Assigned/open/overdue cases and tasks:** count distinct permitted entities at as-of, with active assignment/effective dates, task/case status and due-date policy. Explain overlap; do not sum overlapping open/overdue categories as separate people.
- **Unique graduates helped:** distinct students with a qualifying evidenced assistance/contact action in the selected period. Publish the qualifying action types and exclude mere assignment/system events. A student helped by two staff may appear once in each relevant staff row but once overall; team/university totals are deduplicated, not a sum of staff distinct counts.
- **Manual messages:** accepted authorised staff-initiated recipient/message events, separating sent/provider-accepted/delivered/failed/suppressed where supported. A batch is not one graduate; duplicate retries are not additional sends. Automated campaign/reminder messages are reported separately, not credited to the owner. Preview/draft creation is not a sent message.
- **Assisted completions:** a distinct student/campaign completion with evidenced staff assistance under a documented attribution policy. Store actual completion source/actor and explicit assisted_by; show joint/assisted context where several staff helped. A student self-completing after a reminder is not automatically an assisted completion. Distinguish completion attribution from earlier assisted-question counts; team totals deduplicate graduates/campaigns.
- **Pending tasks and queue age:** unresolved permitted tasks and elapsed time since the relevant queue/assignment entry, with precise timestamp definition. Exclude paused time only if reliably recorded and explicitly labelled. Median/oldest age and unavailable history can inform workload, not fabricated contact duration.
- **End-to-end funnel:** where instrumented, show assignment → first substantive contact → assistance → submitted survey → follow-up/action closure, with unique-student/campaign denominators, missing events and as-of. Conversion/cycle-time figures require actual recorded timestamps and clearly stated populations, not causal claims about staff or graduate outcomes.

Optional weighted capacity inputs (e.g. available hours or case complexity) are **proposed**, institution-configured and unvalidated for performance assessment. Show raw counts and assumptions alongside them; no automatic staff league table, fake productivity score or higher-count-is-better claim. Consider leave, part-time work and different case mix fairly rather than inferring capacity from message counts.

#### Event and attribution model

Use an append-only/idempotent event stream or equivalent audited history. Record event ID/idempotency key, tenant, student/case/task where relevant, **actor** (authenticated staff/student/system), **source** (UI/provider/import/automation), explicit **assisted_by** (verified staff identity, never inferred owner), channel, campaign, survey/question version, answer ID/revision ID, event type and outcome, occurred-at UTC and recorded-at, plus applicable assignment/team effective-at snapshot and provenance. Use server-verified identities/permissions; a free-text upload cannot impersonate another staff actor.

Separate first accepted answer events from revisions, imports/backfills and provider delivery updates. A repeated webhook/save/retry for the same logical event must not inflate counts. A revision by staff B to an answer first assisted by staff A gives B a revision event, not another newly answered question or reassigned credit. A self-service first answer later edited with staff help stays a self-service first answer plus an assisted revision. Preserve deletions/corrections under audit and apply documented reporting exclusions; do not silently rewrite history.

Reassignment changes current workload from its effective time forward, not the actor/source of historical notes, calls, answers or messages. A case transfer from A to B must not move A's old activity to B. Use historical team membership/assignment where applicable, with current organisational labels clearly distinguished. Clearing an assignment cannot erase valid activity attribution. Limit dashboard event payloads and staff/student personal information to the approved purpose and retention policy.

#### Drill-down, freshness and export

Every metric exposes its definition, selected filters, count basis, missingness and last refresh/as-of; authorised users can drill into minimal event/record evidence matching the aggregate and investigate duplicates/revisions. No hidden unrestricted event dump. Safe permissioned export respects the same tenant/staff/student scopes, selected filters, timestamp/version/definition context and audit/retention requirements; export a reduced dataset, not all notes or message bodies by default. No third-party staff-data transfer or real-time guarantee without approval and tested infrastructure.

#### Careers analytics acceptance tests

- [ ] Fixture: staff A genuinely assists **3 first answers by phone**, staff B assists **2 first answers by WhatsApp**, automation accepts **4 separate first answers**. Display A Phone=3, B WhatsApp=2, Automated=4, staff-assisted total=5 and overall distinct first answers=9; neither owner nor another staff member receives automation credit. A self-service fixture is separately classified, not blended into staff totals.
- [ ] Duplicate saves/webhooks/import replays do not inflate question/call/message/CRM counts. An edit to any of the five assisted answers adds a separate revision count, not a sixth assisted first answer; a B revision of A's answer preserves A's original attribution. Student first answers edited by staff remain self-service-first plus assisted revision.
- [ ] Reassigning A's case to B updates current queue workload at the recorded effective time but leaves A's historical calls/entries/answer attribution unchanged. Team totals deduplicate shared graduates and assisted completions rather than summing overlapping staff unique counts.
- [ ] Period/cohort/campaign/team/staff filters and event-time/as-of modes reconcile to authorised drill-down; UTC storage and Europe/London day/DST boundaries are tested. Historical snapshots without source history show unavailable, not invented values.
- [ ] Own-staff defaults, permitted admin/data comparisons, assigned-record restrictions and tenant isolation pass for UI, API, AI retrieval and exports. Known foreign staff/student/event IDs cannot leak aggregates or records; permission revocation takes effect and access/export is audited.
- [ ] Manual/automated message outcomes, genuine assistance, recorded call attempts/completions, pending tasks and queue age use documented source events. Missing durations/capacity/history stay N/A; drafts, assignment and failed messages do not masquerade as delivered outreach or completed help. Staff transparency/retention settings are demonstrable; proposed weights never appear as validated performance measures.
