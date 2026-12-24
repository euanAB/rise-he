# RISE HE Portal — Cursor Build Brief (university-facing product)

> **What this is.** One self-contained build brief to hand to Cursor (an AI coding agent) to build the real **RISE HE Portal** from scratch: a multi-tenant SaaS used by **university clients** (analysts / data teams, careers advisers, university admins, billing contacts) to run pre-Graduate-Outcomes graduate check-ins, see TEF-style post-study indicators, flag graduates who need help, and run targeted careers support.
>
> **Prepared:** Sunday 15 November 2026 (Europe/London) for Euan McGinness.
> **Repo path:** `docs/webportal-project.md` (Windows: `C:\Users\euanm\CODING\RISE HE\docs\webportal-project.md`).
> **Last updated:** Tuesday 22 December 2026 (Europe/London). The changes agreed in the 22 December meeting are in §4.0A, which wins over older wording in §4 where they differ. "Survey" on screen is the Flow Survey of this brief. Flow Survey is the check-in product. The builder uses 2026 HE Version 3. Flow opens on Questions: one column of question cards, edited in place like a familiar form builder, with Logic map and Messages one click away. Campaigns and Flows are included outreach tools. Earlier call items stay tagged [Call with Mo, 15 Nov 2026 (recording)] and indexed in §11B.
> **Status:** requirements to build. Nothing here is live software, a signed price, a selected vendor, or permission to send messages, import real graduate data, buy services or deploy.

---

## 0. How to use this brief (read first, Cursor)

### 0.1 Order of authority (when sources disagree)

1. **This brief** (it reconciles everything below and flags conflicts).
2. `docs/source/RISE-HE-University-Admin-FINAL-Specification.md`: the 9 Nov 2026 university-admin spec (copy from REFS, see §11.4). Its **Appendix S** holds the verbatim survey wording.
3. `docs/source/rise-he-cursor-build-spec.md`: the 8 Nov 2026 production build spec. Sections 1–12 are normative; its Appendix A gives the detailed acceptance tests.
4. `docs/design/portal-v2.html` is the **visual source of truth** (decision of 15 Nov 2026, `docs/DECISIONS.md`). Navigation follows portal-v2 (Home, Analytics, Students, Goals, Outreach, Careers, …), and the brief's older page names are route aliases. Outreach holds Surveys, One-off messages and Automated flows. Individual students (was Traffic lights) sits in Analytics. The older `docs/design/rise-he-portal-upgraded.html` is **archive only**. It was the earlier visual source (41-screen static click-through, SHA256 `7d203048dbd088989ba2933a79302cb934239824eae8db8b04ebe845b4951f46`). Copy its **look, layout, labels and screen structure**. Do **not** copy its numbers, which are synthetic and in places internally inconsistent (see §9.4).
5. The Pulse UI kit (`REFS\02-pulse-ui-kit\pulse-ui-kit\`), for styling tokens and components only.

### 0.2 Source tags used throughout

| Tag | Meaning |
|---|---|
| **[REQ-CHAT]** | Typed by Euan in the project chat (7–9 Nov 2026 and later). **[REQ-CHAT raw]** = confirmed against the exported raw message in the 15 Nov review |
| **[REQ-CALL]** | Said on a phone call with Grok Bot and relayed into chat. The calls were the 8 Nov build-spec calls, the 8 Nov domain/onboarding call and the 9 Nov design-upgrade call. Original audio is not available, so this is the relayed content, not verbatim. **[REQ-CALL raw]** marks items taken directly from the exported relay messages in the 15 Nov review |
| **[REQ-MEM]** | Confirmed facts stored in the bot's memory from those conversations (dated) |
| **[SPEC-8NOV]** | `rise-he-cursor-build-spec.md` (8 Nov), built from the build-spec calls |
| **[ADMIN-9NOV]** | `RISE-HE-University-Admin-FINAL-Specification.md` (9 Nov) |
| **[MOCK]** | Seen in the final 41-screen mockup |
| **[DESIGN-ADD]** | A design or implementation addition in this brief that **nobody requested**. It exists for completeness or safety. Implement it, but it may be challenged |
| **[REC]** | A recommendation, **not a decision** (tech stack, vendors, defaults) |
| **[OPEN]** | Undecided. Do not invent behaviour; build it configurable or stub it, and list it in §11 |
| **[ASSUMPTION]** | A working assumption that is not verified (e.g. pricing) |
| **[Call with Mo, 15 Nov 2026 (recording)]** | Agreed on the recorded call between Euan and Mo (Mohammed Yakub, the tech lead) on 15 Nov 2026. These items were relayed into the brief from that recording. Where one conflicts with an earlier item, the conflict is flagged, not silently resolved |

### 0.3 Coverage limitation (be honest about this)

The brief was compiled from:
- the two consolidated specs, which were themselves compiled from the 7–9 Nov chat and the relayed phone calls;
- the project pack (business, launch, hosting, sprint and methodology docs; requirement addenda);
- the final mockup HTML;
- the REFS manifest and the Pulse UI kit;
- the OfS TEF methodology PDFs saved in `/workspace/tef-research`;
- the HESPA discussion document (15 Nov);
- the bot's stored memory facts.

**Update 15 Nov 2026: the raw chat and call relays were reviewed.** The exported transcript (JSON lines) was read in full: every message Euan typed and every `the call` relay, i.e. the dictated instructions passed from the phone calls into the chat, including the short "What the user said on the call" quotes. Each was compared against this brief. Everything missing was added: inline where it fits, and as §11A where it was new, with sources in Appendix B rows 34–60. The relays are the call agent's summaries of what Euan said, not verbatim audio. Euan's direct words on calls survive only as the short quotes. The exports were a mix of full pages and "messages said" pages. The said-messages pages (positions ~5–480 of that numbering) appear to span the whole session, from 7 Nov to 15 Nov; some full-transcript position ranges were not exported page by page (see §11.1).

### 0.4 Golden rules for the build (non-negotiable)

1. **University-facing first.** Every screen in the mockup is part of the *university tenant* portal. RISE-internal operator tooling is secondary (§1.5).
2. **One codebase, one deployment, many universities.** Each university is a tenant on its own subdomain, like Euan's Pulse project. No per-client installs. [REQ-MEM 8 Nov]
3. **Official ≠ proxy ≠ individual signal.** Keep official published OfS/Jisc figures, RISE early-survey proxies and individual support traffic lights separate and labelled everywhere: UI, exports and AI. Never call a RAG an official TEF grade or rank. Never coach Graduate Outcomes answers. Never guarantee TEF, employment or a red→green move. [SPEC-8NOV §1]
4. **Selecting, opening, assigning or drafting never sends anything.** Every send needs an explicit confirmation, a consent/suppression check at preview *and* send time, idempotency and an audit record. [SPEC-8NOV §3]
5. **The AI drafts, humans decide.** The AI panel never publishes, sends, assigns or overwrites a RAG without an explicit, separate human confirmation. [SPEC-8NOV §3.8]
6. **Tenant isolation everywhere**, enforced server-side: every row carries `tenant_id`, Postgres RLS is on, and cross-tenant tests run in CI.
7. **No real personal data until authorised.** Use synthetic, clearly labelled seed data only. The demo tenant states on screen that all figures are example data.
8. **No personal data in URLs or logs.** Student survey links use opaque tokens.

---

## 1. Product overview, users and roles

### 1.1 What RISE HE is

**RISE HE Portal** is the brand of the web dashboard [REQ-MEM 8 Nov]. It is an **HE graduate-outcomes analytics and targeted careers-support service** for university analysts and careers teams [REQ-MEM 8 Nov]. The platform covers:

- **Early graduate check-in surveys**, run *before* the official Jisc Graduate Outcomes (GO) survey window. They use hosted web pages and/or WhatsApp, with email and careers phone assistance.
- **Post-study analytics as the default lens.** This means the TEF post-study indicators: **progression, use of skills, earnings** (§5.1) [REQ-CHAT; OfS method 2026]. The views break down by institution, subject and year, with benchmarks.
- **Separate individual support traffic lights (RAG)**: a TEF lens, a league-table lens and an optional overall signal. Each light shows its reasons and suggested next actions [REQ-CHAT 7 Nov; MOCK].
- **A Careers CRM workspace for advisers.** It holds overview numbers, a prioritised queue, a personal caseload and an allocation flow. Calls, emails and WhatsApp are logged, and AI captures and collates contact information [REQ-MEM 8 Nov].
- **Flow Survey**, the check-in product universities buy: ask graduates the right questions, keep them answering across WhatsApp, SMS and the branded page, and turn those answers into completion, traffic lights, TEF proxies and Jisc ready. This is the current campaign builder, moved. Setup guide, Goals, questions, survey logic, messages, schedule, preview, review, versions, reports, resume, HE wording review and cost range all stay. [REQ-CALL 8 Nov; Flow Survey split, 20 Dec 2026]
- **Campaigns**, included omnichannel sends: several paths, several audiences, several messages, every enabled channel, over several days. Single message stays as one path with one message. Campaigns never collect survey answers and never send the survey link.
- **Flows**, included triggered sequences: trigger, filters, delays, splits, messages and careers actions. A Flow may start or chase a Flow Survey. The Flow Survey then sends its own invite, reminder and resume messages. Flows never send the survey link.
- **A right-docked AI assistant** ("RISE HE Assistant") styled like Klaviyo Composer [REQ-MEM 8 Nov].
- **Admin**: settings, users and roles, SSO, the 90-day lock, cohorts and timing buffers, branding and domains, GDPR, audit and billing [REQ-CALL 8 Nov; MOCK].

**Business context (secondary):**
- Goal: **2 university clients at ≥ £15,000/year each** [REQ-MEM 8 Nov].
- Team: Euan, plus one tech person and one HE specialist.
- Key dates: outreach in **early Jan 2027**, demos **from 18 Jan 2027**, clients contracted, onboarded and ready to message students by **end Feb 2027** [REQ-MEM 8 Nov].

### 1.2 Personas

| Persona | Lands on | Primary jobs | Source |
|---|---|---|---|
| **University analyst / data team** (primary) | **Dashboard** (default landing) | Institutional and subject outcomes, benchmarks, trends, individual risks; configure cohorts, imports, campaigns, timing; export | [REQ-MEM 8 Nov] |
| **Careers adviser** | Careers → My caseload (configurable) | Work assigned graduates, log calls/emails/WhatsApp, phone-assisted survey completion, follow-ups | [REQ-MEM 8 Nov] |
| **University admin** | Dashboard | Users, roles, SSO, branding/domain, cohorts/timing, delegation, billing, tickets | [SPEC-8NOV §2] |
| **Billing contact** (if invited) | Billing | View plan, usage, invoices; no graduate data | [MOCK set-users "S. Morgan · Billing"; ADMIN-9NOV §1] |
| **RISE operator / RISE finance** (internal) | Separate operator console (§1.5) | Provision tenants, domains, support recovery, cross-tenant finance | [SPEC-8NOV §2] |

### 1.3 Roles and permissions matrix

Enforce every permission **server-side**: UI, API, exports, AI tool calls, background jobs and file downloads. The UI may hide controls, but hiding is never the control. [SPEC-8NOV §2]

| Capability | Uni admin | Data team | Careers | Billing (uni) | RISE operator | RISE finance |
|---|---|---|---|---|---|---|
| View Dashboard / Reports / Traffic lights | ✅ | ✅ | ✅ (scoped: assigned/authorised records for drill-down) [ADMIN-9NOV] | ❌ | support-only, audited | ❌ |
| View Profiles + graduate records | ✅ | ✅ | ✅ assigned/authorised scope (default assigned-only) | ❌ | support-only, audited | ❌ |
| Upload / import / student linking / live connection | ✅ | ✅ | ❌ | ❌ | assist, audited | ❌ |
| Export CSVs (profiles, reports, queue) | ✅ | ✅ | own caseload only | ❌ | ❌ | ❌ |
| Create/edit campaigns, flows, survey versions | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Submit campaign for review | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Approve / go live / pause** campaign | ✅ | ✅ if granted [OPEN: four-eyes rule] | ❌ | ❌ | ❌ | ❌ |
| Configure cohorts & timing buffers (W/B/L/C) | ✅ | ✅ | view only | ❌ | ❌ | ❌ |
| Branding publish, custom domain | ✅ | ✅ if granted | ❌ | ❌ | approve domain/logo/favicon (internal) | ❌ |
| Careers CRM: queue, caseload, log contact, notes, tasks | ✅ | view | ✅ assigned/authorised | ❌ | ❌ | ❌ |
| Manual outreach send (WhatsApp/email) | ✅ | ❌ | ✅ assigned/authorised | ❌ | ❌ | ❌ |
| Phone-assisted answer entry | ✅ | ❌ | ✅ assigned/authorised | ❌ | ❌ | ❌ |
| Allocation rules (edit / publish) | ✅ | ✅ if granted | ❌ (view) | ❌ | ❌ | ❌ |
| Careers Team Analytics | ✅ all staff | ✅ all staff | **own activity only** | ❌ | ❌ | ❌ |
| Settings → Users & roles, invite, deactivate, unlock | ✅ | ❌ | ❌ | ❌ | support recovery only | ❌ |
| Settings → Security & SSO | ✅ | ❌ | ❌ | ❌ | assist, audited | ❌ |
| Settings → Data & GDPR | ✅ | ✅ view [DESIGN-ADD] | ❌ | ❌ | ❌ | ❌ |
| Settings → Audit log | ✅ | read (scoped) | ❌ | ❌ | ✅ | ❌ |
| Billing: view | ✅ | ❌ (configurable) | ❌ | ✅ | ✅ | ✅ |
| Billing: change plan / payment method | ✅ | ❌ | ❌ | ❌ [OPEN] | ✅ | ✅ |
| Own-tenant finance (cost per completion, usage) | ✅ | [OPEN] | ❌ | ✅ view | ✅ | ✅ |
| Cross-tenant margin, internal staff costs | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ only |
| Tickets (create/view) | ✅ | if granted | if granted | if granted | ✅ | ❌ |
| Sandbox create / promote config | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| AI assistant | ✅ | ✅ | ✅ (scoped) | Billing page only [DESIGN-ADD] | ❌ | ❌ |

Further rules:
- **Last admin:** the institution's last active admin cannot be removed or demoted.
- **Role source:** roles come from RISE HE tenant membership. An IdP claim alone never grants admin.
- **Billing role:** shown in the mockup but missing from the 8 Nov role list. Implement it as a narrow role. [MOCK; OPEN whether a billing contact may change the plan]

### 1.4 User lifecycle states

`Invited` → `Active` → `Inactivity-locked` | `Deactivated`.
- **Invitations expire.** The mockup shows "Invite expires in 5 days", so make the expiry configurable, default 7 days [DESIGN-ADD default].
- **The 90-day lock is confirmed.** See §8.3. [REQ-CALL 8 Nov]

### 1.5 Secondary scope: RISE internal operator console (build after the university portal)

> The full nine-step onboarding order from the 8 Nov call, the Plesk API option and the university's first-run checklist are in §11A.4.

These items are not in the university sidebar [ADMIN-9NOV App. C]:
1. Prospect record: URL, name, logo, expected profile count, notes.
2. Agreement and e-sign before university access.
3. After signature, invite the nominated contact; the uni admin then adds admins, billing and careers users.
4. RISE staff approve the domain, logo and favicon.
5. Subdomain provisioning: Cloudflare DNS via API (§6.5). MVP may be **manual at contract signing** [REQ-CALL 8 Nov].
6. Client onboarding wizard on the RISE dashboard [REQ-CHAT asked].
7. Cross-client margin and internal staff costs (RISE finance only).
8. Operator break-glass and least-privilege support recovery.
---

## 2. Recommended tech stack and architecture

Everything in this section is a **[REC]** unless it is tagged otherwise. The 8 Nov spec also lists its stack as "proposed — not selected". Choose a component, record the choice in `docs/decisions/ADR-xxx.md`, and keep provider adapters swappable.

### 2.1 Stack

| Layer | Recommendation | Why |
|---|---|---|
| Framework | **Next.js (App Router, v16) + React 19 + TypeScript (strict)** | The Pulse UI kit targets exactly this stack (`DEPENDENCIES.md`: Next 16, React 19, Tailwind 4.2). [SPEC-8NOV §9] proposes Next.js/React + TS |
| Styling / components | **Tailwind CSS v4 + shadcn/ui (New York) + Radix + lucide-react**, copied from the Pulse kit | Required look (§7) |
| Charts | `recharts` (already in the Pulse kit deps) | |
| Forms / validation | `react-hook-form` + `zod` (shared schemas client/server) | |
| Database | **PostgreSQL** (managed, UK/EU region) with **row-level security** | [SPEC-8NOV §8, §9] |
| ORM / migrations | Prisma or Drizzle [REC; pick one]. Must support RLS session variables (`SET app.tenant_id`) | |
| Jobs / queue | Postgres-backed queue (e.g. pg-boss) or a managed durable workflow service [REC] | Used for sends, reminders, recalculation, imports and the 90-day sweep |
| Object storage | S3-compatible private buckets, tenant-prefixed, signed URLs | Logos, imports, attachments |
| Auth | Email + password + MFA for local users, plus **SAML 2.0 / OIDC SSO per tenant (required)**. Use a library or service that supports per-tenant SAML (e.g. a SAML/OIDC broker) [REC] | [SPEC-8NOV §2] |
| AI | LLM gateway adapter with **tool-level RBAC**, parameterised analytics queries (no free-form SQL), PII minimisation and no training on tenant data [REC] | [SPEC-8NOV App. A §8] |
| Messaging | **WhatsApp via Twilio** (adapter chosen 16 Nov 2026, **not purchased**; demo and sandbox stay on the simulation sink). Transactional email (provider TBD) and **phone** (manual logging; telephony integration OPEN). SMS only when the tenant switches it on, default off | |
| DNS | **Cloudflare API** for platform subdomains [REQ-MEM 8 Nov] | §6.5 |
| Hosting | One shared app with wildcard subdomain plus custom-domain support and managed TLS. The candidate platform is OPEN: a managed platform (e.g. Vercel / Render / Cloudflare) **or** self-managed Plesk/VPS **only if** the tech owner can operate it [project-pack hosting plan]. Data residency must be checked per university contract (UK-only is not a universal UK GDPR requirement) | |
| Monitoring | Error tracking, uptime, structured logs **without PII**, alerting | |
| Testing | Vitest (unit), Playwright (e2e and visual comparison against the mockup), plus a cross-tenant isolation suite in CI | |

**Budget reference:** illustrative shared hosting of about £75/month (£30 app / £25 DB / £10 storage / £10 monitoring) [SPEC-8NOV]. This is planning only.

### 2.2 Multi-tenancy model (REQUIRED behaviour, implementation REC)

- **One codebase, one deployment, one database cluster.** Every tenant-owned row has `tenant_id`. RLS policies use `current_setting('app.tenant_id')`, which is set per request or transaction from the resolved tenant and the user's membership. [REQ-MEM 8 Nov; SPEC-8NOV §8]
- **Environment flag:** `tenant.environment = production | sandbox`. Each university gets a sandbox tenant with an isolated schema/namespace and separate credentials. Simulation sinks are used for every channel, and **only configuration is promoted** [SPEC-8NOV §3.2].
- **Tenant resolution (middleware):**
  1. `Host` header → `custom_domains.hostname` (verified + active) → tenant.
  2. Else `{slug}.{PORTAL_ROOT_DOMAIN}` → `tenants.slug`.
  3. Else the marketing/operator host.
  4. Reject unknown hosts. A hostname bound to tenant A must never serve tenant B. [SPEC-8NOV §3.4]
- **Hostnames per tenant:**
  - **Portal (staff):** `{slug}.{PORTAL_ROOT_DOMAIN}`. The root domain is **[OPEN]**. `*.risesurvey.com` was discussed "if owned" [REQ-CHAT 8 Nov]. Keep it in env `PORTAL_ROOT_DOMAIN`.
  - **Hosted survey (students):** the default is `{slug}.{SURVEY_ROOT_DOMAIN}`. The optional university custom domain (e.g. `survey.uni.ac.uk`) is **REQUIRED capability** [REQ-CALL 8 Nov]: DNS TXT verification, then CNAME to the RISE edge, with managed TLS.
- **Per-student survey URL:** unique per-student URLs are acceptable [REQ-MEM 8 Nov]. They must be **opaque, revocable, expiring tokens** with no names, emails or student IDs. The mockup shows `survey.northbridge.example/r/G2026-0001`, which embeds a student ID. **Do not copy that pattern.** Use `/r/{token}` with ≥128-bit random tokens stored hashed.

### 2.3 Architecture diagram

```mermaid
flowchart LR
  subgraph Edge
    DNS[Cloudflare DNS\n*.portal root, *.survey root] --> APP
    CD[University custom domain\nsurvey.uni.ac.uk CNAME] --> APP
  end
  APP[Next.js app\nmiddleware: host→tenant\nApp Router: /(portal) /(survey) /(operator)] --> DB[(Postgres + RLS)]
  APP --> OBJ[(Object storage)]
  APP --> Q[Job queue / workers]
  Q --> WA[WhatsApp adapter]
  Q --> EM[Email adapter]
  Q --> CALC[RAG / buffer / metrics recalculation]
  Q --> IMP[Import jobs]
  WA -->|status webhooks| APP
  EM -->|status webhooks| APP
  APP --> AI[LLM gateway\ntool-level RBAC]
  APP --> IDP[Tenant IdP\nSAML / OIDC]
  APP --> CF[Cloudflare API\nDNS records]
```

### 2.4 Suggested repo layout [REC]

```
/app
  /(portal)/[...]            # university portal: dashboard, reports, profiles, lights, campaigns, careers, settings, billing
  /(survey)/r/[token]        # hosted student survey (white-label, mobile-first)
  /(operator)/...            # RISE internal console (phase 4+)
  /api/webhooks/{whatsapp,email,billing}
/components/ui               # Pulse kit 02-components-ui
/components/admin            # Pulse kit 03-admin-patterns + RISE shell
/components/rise             # RAG badge, buffer badge, lens chips, funnel, journey timeline, flow canvas, AI dock
/lib/{auth,tenancy,rbac,audit,metrics,rag,timing,survey,messaging,ai,import,dns}
/db/{schema,migrations,seed}
/docs/{source,design,decisions,metric-dictionary}
/tests/{unit,e2e,isolation,fixtures}
```

### 2.5 Environments

`local` → `demo` (synthetic only; Euan's demo tenant) → `staging` → `production`. Sandbox tenants live inside production with hard isolation, or in a dedicated sandbox stack [OPEN, SPEC-8NOV §10.9]. A static single-HTML demo may still be hosted on Plesk for marketing, but it is not production [project-pack hosting plan].
---

## 3. Data model

Final schema names are implementation choices. **Ownership, versioning and event semantics are requirements** [SPEC-8NOV App. A §6].

**Conventions for every tenant-owned table:**
- `id uuid pk`
- `tenant_id uuid not null fk → tenants`, with an RLS policy
- `created_at`, `updated_at` (`timestamptz`, stored in UTC; displayed in **Europe/London**)
- `created_by` and `updated_by` where relevant
- soft-delete `deleted_at` only where retention rules allow it

Date-only fields (graduation month, W, campaign start/end) are `date`, computed in Europe/London.

### 3.1 ER overview

```mermaid
erDiagram
  TENANT ||--o{ TENANT_MEMBERSHIP : has
  USER_IDENTITY ||--o{ TENANT_MEMBERSHIP : holds
  TENANT ||--o{ COHORT : has
  COHORT ||--o{ GRADUATE : contains
  COHORT ||--|| TIMING_POLICY : "versioned"
  GRADUATE ||--o{ STUDENT_IDENTIFIER : has
  GRADUATE ||--o{ OFFICIAL_WINDOW_REF : "W per graduate"
  TENANT ||--o{ CAMPAIGN : runs
  CAMPAIGN ||--o{ CAMPAIGN_VERSION : versions
  CAMPAIGN_VERSION }o--|| SURVEY_VERSION : uses
  SURVEY_VERSION ||--o{ QUESTION_VERSION : has
  SURVEY_VERSION ||--o{ BRANCH_RULE : has
  CAMPAIGN ||--o{ CAMPAIGN_MEMBER : audience
  GRADUATE ||--o{ CAMPAIGN_MEMBER : in
  CAMPAIGN_MEMBER ||--|| SURVEY_STATE : "one per grad×campaign×version"
  SURVEY_STATE ||--o{ CURRENT_ANSWER : has
  CURRENT_ANSWER ||--o{ ANSWER_REVISION : history
  CAMPAIGN_MEMBER ||--o{ RESUME_TOKEN : links
  GRADUATE ||--o{ CONTACT_EVENT : log
  GRADUATE ||--o{ RAG_ASSESSMENT : signals
  GRADUATE ||--o{ BUFFER_STATUS : timing
  GRADUATE ||--o{ CASE : support
  CASE ||--o{ ASSIGNMENT : history
  CASE ||--o{ TASK : has
  TENANT ||--o{ ALLOCATION_RULESET : routes
  TENANT ||--o{ IMPORT_JOB : imports
  IMPORT_JOB ||--o{ IMPORT_ROW : rows
  TENANT ||--o{ BENCHMARK_VALUE : compares
  TENANT ||--o{ SUBSCRIPTION : billed
  SUBSCRIPTION ||--o{ INVOICE : has
  TENANT ||--o{ COST_LEDGER_ENTRY : costs
  TENANT ||--o{ AUDIT_EVENT : audit
  TENANT ||--o{ TICKET : support
  TENANT ||--o{ CUSTOM_DOMAIN : domains
  TENANT ||--|| SSO_CONFIG : sso
  TENANT ||--o{ AI_SESSION : assistant
```

### 3.2 Tenancy, identity, access

| Entity | Key fields | Notes |
|---|---|---|
| **Tenant** | `slug` (subdomain, unique, `[a-z0-9-]`), `legal_name`, `display_name`, `ukprn` (nullable; mockup "UKPRN 10099999 (example)"), `timezone` default `Europe/London`, `environment` (`production`/`sandbox`), `parent_tenant_id` (sandbox → prod), `status` (`prospect`/`onboarding`/`active`/`suspended`/`offboarded`), `primary_admin_membership_id`, `licensed_profile_count`, `logo_asset_id`, `brand_primary_colour` (mockup `#16264D`), `show_overall_signal bool` (Settings toggle), `consent_check_before_outreach bool` (default true), `raw_response_retention_months int` (mockup 24) | [MOCK set-inst/set-sec/set-gdpr] |
| **UserIdentity** | `email` (unique), `name`, `mfa_enrolled`, `password_hash` (nullable if SSO-only) | Global person |
| **TenantMembership** | `tenant_id`, `user_id`, `role` (`uni_admin`/`data_team`/`careers`/`billing`), `scope` (`assigned_only`/`team`/`all`) for careers, `state` (`invited`/`active`/`inactivity_locked`/`deactivated`), `last_interactive_login_at` (UTC), `locked_at`, `lock_reason`, `deactivated_at`, `title` (e.g. "Head of Graduate Outcomes") | The 90-day lock applies per membership by default [OPEN: membership vs global] |
| **UserInvitation** | `email`, `role`, `token_hash`, `expires_at`, `accepted_at`, `invited_by` | Single-use |
| **SSOConfig** | `protocol` (`saml`/`oidc`), `issuer`/`entity_id`, `acs_url`/`redirect_uri`, `metadata_xml`/`discovery_url`, `certs[]` (with `not_after`, overlap rotation), `verified_domains[]`, `status` (`draft`/`testing`/`active`/`disabled`), `enforced bool`, `last_test_at` | [SPEC-8NOV §2] |
| **Session** | `membership_id`, `refresh_token_hash`, `ip_hash`, `ua`, `expires_at`, `revoked_at` | Revoked on lock or deactivation |
| **SecurityEvent** | `type` (login_success, login_fail, lock, unlock, mfa, sso_reject…), `membership_id`, `evidence` jsonb | Also mirrored to the audit log |
| **CustomDomain** | `hostname`, `purpose` (`survey`/`portal`), `txt_token`, `cname_target`, `status` (`pending_dns`/`verifying`/`issuing_cert`/`active`/`error`/`expiring`), `cert_expires_at`, `last_checked_at`, `hsts_enabled` | [SPEC-8NOV §3.4] |
| **PlatformSubdomain** | `tenant_id`, `fqdn`, `cloudflare_record_id`, `status`, `created_via` (`api`/`manual`) | Cloudflare provisioning (§6.5) |

### 3.3 Cohorts, graduates, timing

| Entity | Key fields | Notes |
|---|---|---|
| **Cohort** | `name` (e.g. "2026 graduates"), `academic_year` (e.g. 2025/26), `graduation_year`, `record_count` (derived), `is_current` | Mockup: "2026 graduates · 1,840 records" |
| **TimingPolicy** (versioned per cohort) | `version`, `buffer_months B` (int; example 3–6, **no locked default**), `lead_time_days L`, `campaign_duration_days C`, `deadline_alert_days` (mockup "14 days before campaign end"), `at_risk_runway_days` threshold, `approved_by`, `approved_at`, `reason`, `effective_from` | [SPEC-8NOV §6; MOCK set-cohort] |
| **OfficialWindowRef** (per graduate) | `graduate_id`, `expected_window_open_date W` (date), `source_reference` (text/URL of the Jisc schedule used), `verification_state` (`unverified`/`verified`), `verified_by`, `verified_at`, `cohort_mapping_note` | Missing or unverified → "Needs verification / Unscheduled" |
| **Graduate** (aka Profile) | `cohort_id`, `display_name`, `given_name`, `family_name`, `course_name`, `subject` (CAH or local subject group; mockup subjects: Nursing & allied health, Computing, Engineering, Law, Business & management, Psychology, Education, Film & media), `level` (UG/PG), `mode` (FT/PT), `graduation_date` / `graduation_month`, `graduation_year`, `email`, `phone_e164`, `phone_label` (mockup "Phone (C4 number)": meaning of "C4" is **[OPEN]**), `preferred_channel`, `accessibility_needs`, `do_not_contact bool`, `source` (e.g. "CSV upload · graduate-records-2026.csv"), `uploaded_at`, `owner_membership_id` (assigned adviser) | |
| **StudentIdentifier** | `graduate_id`, `scheme` (`institution_student_id`/`husid`/`email`/`other`), `value` | Matching and dedupe (§5.9) |
| **Graduate: required client-file fields** [Call with Mo, 15 Nov 2026 (recording)] | Every client import must supply, and `Graduate` must store: `hesa_sid` (**HESA SID/HUSID**, unique per tenant when present); `student_id` (institution student ID, unique per tenant, the primary match key); `given_name` (**First name**); `family_name` (**Last name**); `phone_e164` (**Phone number**); `student_population` (**Taught or registered student?** enum `taught`/`registered`); `email`; `course_mode` (**Course Mode**, enum `FT`/`PT`); `course_level_detailed` (**Course Level**: detailed level, e.g. `first_degree`, preferred) **and** `course_level_band` (`UG`/`PG`, derived from the detailed level or supplied directly when only UG/PG is known); `domicile` (code + label, e.g. UK/EU/non-EU or the HESA domicile code the client holds; the code list is [OPEN]); `course_name` (**Course Name**, the university's internal course); `cah2_code` (**CAH2 subject**, supplied if available, otherwise resolved from `CourseCah2Mapping`) | The Subject tab (§4.2A.2) cannot place a graduate without a CAH2 code. Graduates with no CAH2 code are listed as **"Unmapped subject"** and excluded from subject rows until mapped |
| **Cah2Subject** (reference, global) [Call with Mo, 15 Nov 2026 (recording)] | `code` (e.g. CAH11-01), `label` (e.g. "Computing"), `cah1_code`, `version` | Loaded from the published HESA CAH list. Global, read-only; not tenant data |
| **CourseCah2Mapping** (per tenant) [Call with Mo, 15 Nov 2026 (recording)] | `tenant_id`, `course_name` (normalised), `course_code` (optional internal code), `cah2_code`, `source` (`client_file`/`manual`/`suggested`), `confirmed_by`, `confirmed_at`, `version` | Universities map internal courses to CAH2 sector subjects. One course maps to exactly one CAH2 code per mapping version. A suggested mapping never takes effect until a person confirms it |
| **List** [Chat, 16 Nov 2026] | `name`, `kind` (`cohort`/`manual`), `jisc_window_opens` (date, the list's W), `jisc_source` (text), `verification_state` (`unverified`/`verified`), `last_contact_on` (date; do not contact this list after), `created_at` | A list is what a campaign can send to. Each list has its own allowance from the plan. Dates are edited on the list's settings page |
| **ListMembership** | `graduate_id`, `list_id` | A graduate may be on more than one list and counts once toward each list. The mockup line "2026 cohort · Main survey wave · Careers support" is these memberships |
| **ConsentRecord / Suppression** | `graduate_id`, `channel` (`email`/`whatsapp`/`phone`/`all`), `purpose`, `lawful_basis`, `status` (`granted`/`withdrawn`/`suppressed`), `source` (import/branded page/staff/inbound STOP), `captured_at`, `evidence` | Channel preference ≠ consent [MOCK set-gdpr] |
| **BufferStatus** (derived, stored for querying) | `graduate_id`, `campaign_id`, `W`, `I`, `campaign_start`, `campaign_end`, `runway_days`, `status` (`needs_verification`/`on_track`/`at_risk`/`overdue`/`completed`), `reason`, `timing_policy_version`, `computed_at` | §5.3 |

### 3.4 Surveys, campaigns, answers

> **New entity** [Call with Mo, 15 Nov 2026 (recording)]: **CampaignObjective**: `campaign_id` (or `tenant_id` + `cohort_id` for a cohort-wide objective), `target_tef_rating_post_study` (answer to "What TEF rating are you hoping to get for post-study indicators?"; value from the rating scale in `RatingRuleSet`), `target_scope` (`overall`/`per_indicator`), optional per-indicator targets, `derived_targets` jsonb (students needed to reach the target per indicator and per CAH2 subject, recalculated when data changes), `set_by`, `set_at`. Captured in the new first step of campaign setup (§4.9.1 step 0).

| Entity | Key fields | Notes |
|---|---|---|
| **Survey** | `name` (e.g. "2026 HE V3") | Template library ("View library") |
| **SurveyVersion** | `survey_id`, `version`, `status` (`draft`/`published`/`retired`), `published_at`, `published_by`, `he_specialist_reviewed bool`, `review_note` | Publishing never rewrites historical answers |
| **QuestionVersion** | `key` (e.g. `activity`, `empType`, `salary`, `useSkills`, `fitPlans`, `life`), `type` (`choice`/`text`/`scale`/`likert`), `purpose` (`regulation`/`feedback`/`general`/`business_intel`), `text`, `dynamic_text_rule` (e.g. `activityNoun`), `options[]` (`value`, `label`), `metric_tags[]` (e.g. `progression_input`, `skills_use`, `future_fit`, `earnings_band`) | Seeded from Appendix S. `regulation` is the TEF or league-table set. A new blank question starts as `general` |
| **BranchRule** | `from_question_key`, `condition` (JSON: equals / in / ≥), `to_question_key`, `order` | Plain-language rendering: "If answer is X, then ask Y" |
| **FlowSurvey** | `name`, `cohort_id`, `list_ids[]`, `kind` (`main_wave`/`continuation`/`phone_followup`/`pilot`/`warm_up`/`baseline`/`follow_up`), `channel_strategy` (`hosted_page`/`hosted_page+whatsapp`/`whatsapp`/`careers_phone`/`email+whatsapp`/`email`), `status` (`draft`/`in_review`/`approved`/`live`/`paused`/`closed`/`archived`), `starts_on`, `ends_on`, `completion_target int`, `budget_allowance`, `current_version_id` | The check-in. Demo ids stay `c25`, `c24`, `pgt`, `nur`. Audience is the unique graduates across `list_ids`. That count cannot pass `Plan.list_allowance`. Only Flow Survey sends survey messages, and every survey message includes the survey link |
| **FlowSurveyVersion** | `flow_survey_id`, `version`, `survey_version_id`, `flow_graph` jsonb (nodes/edges), `audience_filter` jsonb, `templates` (email/WhatsApp ids), `reminder_policy` (cooldown, cap, quiet hours), `routing_policy` (§5.6), `approved_by`, `approved_at` | An approved live version is immutable |
| **FlowSurveyMember** | `flow_survey_id`, `graduate_id`, `engagement_state` (see §5.5), `invited_at`, `first_click_at`, `started_at`, `completed_at`, `excluded_reason` | |
| **Campaign** | `name`, `purpose` (required), `kind` (`omnichannel`/`single_message`), `status` (`draft`/`in_review`/`approved`/`live`/`paused`/`closed`/`archived`), `starts_on`, `ends_on`, `current_version_id` | Omnichannel send. Paths, audiences, messages and follow-ups live on the version. Never collects survey answers. Never sends the survey link. Cap for this build: 5 paths and 12 messages |
| **CampaignVersion** | `campaign_id`, `version`, `paths` jsonb, `messages` jsonb, `follow_ups` jsonb, `audience_filter` jsonb, `approved_by`, `approved_at` | An approved live version is immutable |
| **CampaignMember** | `campaign_id`, `graduate_id`, `path_id`, `delivery_state` (`delivered`/`clicked`/`failed`/`opted_out`/`pending`), `excluded_reason` | Send report only. A click never creates an answer |
| **Flow** | `name`, `trigger` (`added_to_list`/`campaign_clicked`/`campaign_not_clicked`/`jisc_date_approaching`), `status` (`draft`/`in_review`/`approved`/`live`/`paused`/`closed`/`archived`), `current_version_id` | Triggered sequence. Never sends the survey link |
| **FlowVersion** | `flow_id`, `version`, `graph` jsonb (trigger, filters, delays, splits, messages, careers actions, Start Flow Survey, Chase Flow Survey), `approved_by`, `approved_at` | An approved live version is immutable |
| **FlowMember** | `flow_id`, `graduate_id`, `entered_at`, `current_step`, `status` | |
| **SurveyState** | unique (`tenant`, `graduate`, `flow_survey`, `survey_version`); `position_question_key`, `next_question_key`, `answered_count`, `applicable_count`, `progress_pct`, `last_channel`, `status` (`not_started`/`partial`/`complete`/`opted_out`/`cancelled`), `last_inbound_whatsapp_at`, `wa_window_expires_at` | Rekeyed from `campaign` to `flow_survey`. One shared state across web, WhatsApp and phone [SPEC-8NOV §3.5]. `applicable_count` and `progress_pct` use regulation questions that are still on the flow and on this graduate's branch. `status` is `complete` when every one of those is answered. Feedback, general and business intel do not hold `progress_pct` below 100 |
| **CurrentAnswer** | unique (`tenant`, `graduate`, `flow_survey`, `survey_version`, `question_key`); `value` jsonb, `answer_origin` (enum below), `transport` (`web`/`whatsapp`/`email`/`phone`), `ingest_method` (`native`/`file_import`/`live_connection`), `actor` (`student`/`staff`/`system`), `assisted_by` (membership id; **required** for CAREERS_*), `current_revision_id`, `missing_origin_evidence bool` | Rekeyed from `campaign` to `flow_survey`. [SPEC-8NOV §8] |
| **AnswerRevision** | immutable; `current_answer_id`, `value`, `answer_origin`, `transport`, `actor`, `assisted_by`, `created_at` | Never counted as an extra answer |
| **ResumeToken** | `flow_survey_member_id`, `token_hash`, `expires_at`, `revoked_at`, `last_used_at` | Opaque per-student URL. Rekeyed from campaign member to Flow Survey member |

`answer_origin` enum: `HOSTED_PAGE`, `WHATSAPP_AUTOMATED`, `CAREERS_PHONE_ASSISTED`, `CAREERS_EMAIL_ASSISTED`, `CAREERS_WHATSAPP_ASSISTED`, plus `UNKNOWN`, which is **allowed only for imported historical rows with `missing_origin_evidence = true`; reject it on new answers**. The mockup "Answered via" labels map as: Branded page = HOSTED_PAGE, Automated WhatsApp = WHATSAPP_AUTOMATED, Careers phone = CAREERS_PHONE_ASSISTED, and the Careers channel card also shows "Careers email" and "Careers WhatsApp".

### 3.5 Signals (RAG) and outcomes

| Entity | Key fields | Notes |
|---|---|---|
| **RagRuleSet** (versioned, per tenant) | `version`, `lens` (`tef`/`league`/`overall`), `rules` jsonb (§5.2), `earnings_threshold_gbp` (illustrative 27,000), `approved_by`, `approved_at`, `status` | Must be approved by the HE owner before live use |
| **RagAssessment** | `graduate_id` (or `subset_key` for a group/subset row [Call with Mo, 15 Nov 2026 (recording)]), `campaign_id`, `lens`, `colour` (`green`/`amber`/`red`/`insufficient_data`), `driving_indicators[]` (which of progression / use of skills / earnings are red and therefore drive the TEF-level colour) and `explanation_text` [Call with Mo, 15 Nov 2026 (recording)], `flags[]` (codes: `NOT_HS_OR_STUDY`, `FUTURE_PLANS_NEG`, `SKILLS_NEG`, `EARNINGS_BELOW_THRESHOLD`, `MISSING_REQUIRED`), `reason_text`, `ruleset_version`, `computed_at`, `superseded_at` | History kept ("Traffic light calculated · Not set → Amber" in audit). **Never forced green** |
| **RatingRuleSet** (TEF-style rating bands; versioned) [Call with Mo, 15 Nov 2026 (recording)] | `version`, `scale` (ordered labels, e.g. Requires improvement / Bronze / Silver / Gold, **to be confirmed by Euan**), `colour_map` (rating → colour, e.g. red/bronze/silver), `band_rules` jsonb (how difference vs benchmark and denominator map to a rating), `owner` = Euan, `approved_at`, `status` | **Rules are not defined in this brief.** Euan will supply them (OQ-MO-1). Until approved, the engine shows the score, benchmark and difference but the rating shows **"Rating rules pending"** (neutral grey) and "students till next rating" shows "—" |
| **IndicatorBenchmarkResult** (derived, per calculation run) [Call with Mo, 15 Nov 2026 (recording)] | `scope` (`provider`/`cah2_subject`), `cah2_code` (null for provider), `indicator` (`progression`/`skills_use`/`earnings`), `score`, `benchmark`, `difference_pp` (score − benchmark, in percentage points), `rating` (from `RatingRuleSet`), `denominator` (n), `students_to_next_rating` (int or null), `next_rating_label`, `rating_ruleset_version`, `benchmark_source_id`, `computed_at` | Feeds the Overall bubbles (§4.2A.1) and the Subject table (§4.2A.2) |
| **PopulationRedShare** (derived) [Call with Mo, 15 Nov 2026 (recording)] | `scope`, `indicator` (`progression`/`skills_use`/`earnings`/`headline`), `red_count`, `population_n`, `share_pct`, `computed_at` | `headline` = progression red **and** at least one other indicator red (§5.1.8) |
| **AiRatingSuggestion** | `scope` (graduate/cohort/subject), `suggested`, `rationale`, `evidence_refs`, `reviewed_by`, `review_outcome` | Never overwrites RagAssessment |
| **OfficialOutcomeRecord** [DESIGN-ADD from the early-engagement model, §5.10] | `graduate_id`, `source` (`jisc_go`/`hesa`), `survey_year`, `activity`, `soc_code`, `skills_use`, `matched_at`, `lawful_basis_ref` | **OPEN**: needs lawful access and matching approval. Import only when authorised |

### 3.6 Careers CRM

| Entity | Key fields | Notes |
|---|---|---|
| **Case** | `graduate_id`, `status` (`open`/`in_progress`/`waiting`/`closed`), `need` (reason text, from the RAG flags), `signal` (RAG at open), `priority`, `opened_at`, `closed_at`, `next_action_type` (`call`/`email`/`whatsapp`/`meeting`), `next_action_due` | Mockup audit "Case status changed Open → In progress" |
| **Assignment** | `case_id`, `assignee_membership_id` (nullable = unassigned queue), `effective_at`, `ended_at`, `assigned_by` (user or `allocation_rule:{id}`), `reason` | History preserved; never transfers past credit |
| **Task** | `case_id`, `type`, `due_on`, `status`, `owner_membership_id` | "Due this week" count |
| **ContactEvent** | `graduate_id`, `case_id?`, `campaign_id?`, `channel` (`email`/`whatsapp`/`phone`/`note`/`meeting`), `direction` (`outbound`/`inbound`), `initiated_by` (`automated`/`staff`), `actor_membership_id`, `template_id`, `status` (`queued`/`sent`/`delivered`/`read`/`read_unknown`/`clicked`/`failed`/`suppressed`/`replied`), `provider_message_id`, `duration_min` (calls, manual), `summary` (call summary), `consent_confirmed bool`, `occurred_at` | Covers both the journey timeline and the contact summary counts |
| **Note** | `graduate_id`, `case_id`, `body` (minimised; no special-category data unless approved), `author` | "Leave a note" |
| **AiCaptureSuggestion** | `source_contact_event_id`, `extracted` jsonb (phone, email, employer, job title, start date, activity, consent statements), `status` (`pending`/`accepted`/`rejected`), `reviewed_by` | AI capture and collation of contact info [REQ-MEM 8 Nov]; human-accept only |
| **AllocationRuleSet** (versioned) | `name`, `cohort_id`, `sources[]` (e.g. Red, Amber), `rules[]` (ordered: condition, destination adviser or unassigned queue, optional capacity), `strategy` (`first_match`), `status` (`draft`/`published`), `published_by` | Mockup "Rule order: First match · each graduate follows one path" |
| **Notification** | `recipient_membership_id`, `type` (`rag_shift`/`assignment`/`timing_risk`/`settings_change`/`ticket`), `payload` (minimised), `read_at`, `dedupe_key` | |

### 3.7 Imports, benchmarks, exports

| Entity | Key fields |
|---|---|
| **ImportJob** | `source` (`csv`/`xlsx`/`perlos_file`/`live_connection`), `file_asset_id`, `mapping` jsonb, `mode` (`dry_run`/`commit`), `status` (`uploaded`/`mapped`/`validated`/`committed`/`rolled_back`/`failed`), counts (`source_rows`, `imported`, `updated`, `rejected`, `duplicates`), `error_report_asset_id`, `idempotency_key` |
| **ImportMappingProfile** [Call with Mo, 15 Nov 2026 (recording)] | `tenant_id`, `name`, `column_map` jsonb (client header → required field), `course_level_map` (client values → detailed level + UG/PG band), `mode_map` (client values → FT/PT), `population_map` (→ taught/registered), `version` | Saved so the next file from the same university maps automatically |
| **ImportRow** | `job_id`, `row_no`, `raw` (encrypted, short retention), `result` (`created`/`updated`/`duplicate`/`rejected`), `errors[]`, `graduate_id` |
| **LiveConnection** [OPEN scope] | `system` (SRS/CRM), `status`, `last_sync_at`, `mapping` |
| **BenchmarkSource** | `publisher` (`OfS`/`Jisc`/`HESA`/`CUG`/`internal_illustrative`), `release_name`, `release_date`, `url`, `licence_note`, `is_illustrative bool` |
| **BenchmarkValue** | `source_id`, `metric` (`progression`/`skills_use`/`earnings`…), `scope` (provider/subject), `subject`, `year`, `value`, `denominator`, `ci_low`, `ci_high` |
| **MetricDefinition** (versioned dictionary) | `key`, `label`, `definition`, `numerator`, `denominator`, `exclusions`, `missingness_rule`, `suppression_min_n`, `version`, `official_or_proxy` |
| **ExportJob** | `type` (`profiles_csv`/`report_csv`/`summary_csv`/`queue_csv`/`caseload_csv`/`tef_export`/`league_export`), `filters`, `methodology_version`, `row_count`, `requested_by`, `asset_id`, `expires_at` |

### 3.8 Billing, finance, support, audit, AI

| Entity | Key fields |
|---|---|
| **Plan** | `name` (mockup "Graduate Outcomes · Standard"), `annual_price_ex_vat`, `profile_allowance`, `list_allowance` (graduates allowed **on each list**, and the same cap on one campaign's unique audience; example 2,500, not a signed price), `whatsapp_message_allowance`, `services[]` (e.g. early survey, individual performance intelligence, official outcomes analysis; see §5.12) | Stored graduate records are not capped by `list_allowance`. A tenant may hold many records (the worked example is 10,000 across five lists of 2,000) while each list stays within `list_allowance` |
| **Subscription** | `plan_id`, `cycle_start`, `cycle_end` (mockup 1 Sep 2026 – 31 Aug 2027), `payment_method` (`invoice_po`/`card`), `po_number`, `status`, `contract_ref` |
| **UsageCounter** | `subscription_id`, `metric` (`profiles`/`whatsapp_messages`/`completions`), `used`, `allowance`, `as_of` |
| **Invoice** | `number` (e.g. INV-2026-0091), `issued_on`, `description`, `amount_net`, `vat`, `currency`, `status` (`draft`/`issued`/`due`/`paid`/`void`), `due_on`, `provider_ref`, `pdf_asset_id` |
| **PlanChangeRequest** | `from_plan`, `to_plan`, `effective_on`, `proration_note`, `status` (`requested`/`approved`/`scheduled`/`rejected`), `approved_by` |
| **BillingPreferences** | `billing_contacts[]`, `invoice_email`, `po_required bool`, `vat_number`, `address` |
| **CostLedgerEntry** | `campaign_id`, `category` (`whatsapp`/`email`/`hosting`/`domain`/`ai`/`labour`), `basis` (`budget_allowance`/`provider_actual`), `amount`, `currency`, `fx_rate`, `vat`, `recurring bool`, `status` (`estimated`/`pending`/`actual`/`reconciled`), `source`, `last_synced_at`, `environment`, `simulated bool` |
| **Ticket / TicketReply / Attachment** | `subject`, `priority`, `status`, thread, safe attachment refs (scanned) |
| **AuditEvent** (append-only) | `actor_type` (`user`/`system`/`operator`/`ai_confirmed_by_user`), `actor_membership_id`, `action` (e.g. `profiles.export`, `timing.buffer.update`, `user.invite`, `campaign.approve`, `contact.call.log`), `target_type`, `target_id`, `before` jsonb, `after` jsonb, `reason`, `ip_hash`, `occurred_at` |
| **AiSession / AiMessage / AiActionDraft** | `page_context` (route, filters, selected graduate/campaign), `messages`, `tool_calls` (with RBAC decision), `drafts` (campaign/message/call-note), `feedback` (👍/👎), `cleared_at` |
| **SandboxPromotion** | `from_tenant`, `to_tenant`, `config_types[]`, `diff` jsonb, `approved_by`, `executed_at` |
---

## 4. Information architecture and page-by-page spec

### 4.0 Screen inventory (the 41 mockup screens)

The mockup has **41 screens** (48 anchor sections; the 7 Settings sub-panels sit on one Settings screen):

| # | Screen | Mockup anchor | Production route [REC] |
|---|---|---|---|
| 1 | Dashboard | `#dashboard` (default) | `/` → `/dashboard` |
| 2 | Reports (overview) | `#reports` | `/reports` |
| 3–6 | Flow Survey report × 4 | `#rep-c1` … `#rep-c4` | `/flows/surveys/[id]/report` |
| 7 | Profiles | `#profiles` | `/profiles` |
| 8 | Individual students (was Traffic lights) | `#lights` | `/analytics/students` (`/traffic-lights` redirects) |
| 9–32 | Graduate record × 24 (G2026-0001…0024) | `#r-G2026-00NN` | `/profiles/[graduateId]` (tabs: overview, responses, journey, audit) |
| 33 | Campaigns (omnichannel sends) | `#campaigns` | `/campaigns` |
| 34 | Flow Survey builder | `#builder` | `/flows/surveys/[id]/builder` |
| 35 | WhatsApp preview | `#wapreview` | `/flows/surveys/[id]/preview/whatsapp` |
| 36 | Careers · Overview | `#careers` | `/careers` |
| 37 | Careers · Allocation flow | `#alloc` | `/careers/allocation` |
| 38 | Careers · My caseload | `#caseload` | `/careers/caseload` |
| 39 | Careers · Team queue | `#queue` | `/careers/queue` |
| 40 | Settings (Institution · Users & roles · Cohorts & timing · Branding & domain · Security & SSO · Data & GDPR · Audit log) | `#settings` + `#set-*` | `/settings/{institution,users,cohorts,branding,security,data,audit}` |
| 41 | Billing (Overview · Payments & invoices · Preferences) | `#billing` | `/billing/{overview,invoices,preferences}` |

**Sidebar order (portal-v2, 22 Dec 2026):** Home · Analytics (Overview, Engagement, Subject and demographic, Individual students) · Profiles · Goals · Outreach (Start, Surveys, One-off messages, Automated flows) · Careers · Inbox · Student portal · Settings · Billing.
- The **six main tabs confirmed by Euan on 8 Nov** were Dashboard, Profiles, Campaigns, Careers, Settings and Billing [REQ-MEM 8 Nov].
- **Reports** and **Traffic lights** were added on the 9 Nov call [REQ-CALL 9 Nov].
- The permanent order is [OPEN] (ADMIN-9NOV §10.1). Build the sidebar from a config array so the order can change without code changes.

**Screens to build that are *not* in the mockup** (required by the specs). Place them as follows unless Euan decides otherwise [OPEN placement]:
- **Upload graduate data / Import wizard:** Profiles → "Upload graduate data" (§4.6.1).
- **Student linking / dedupe review:** Profiles → Import → Linking (§4.6.2).
- **Live connection:** Settings → Data & GDPR (§4.13.6) [OPEN scope].
- **Flow Survey create / review & approve:** Flows → Flow Survey (§4.10).
- **Omnichannel Campaign create / review & approve:** Campaigns (§4.9).
- **Triggered Flow create / canvas:** Flows (§4.10A).
- **Manual outreach composer (non-completers):** Careers (§4.12.5).
- **Phone-assisted completion queue and answer-entry form:** Careers and the graduate record (§4.12.6).
- **Careers Team Analytics:** Careers → new sub-tab "Team analytics" (§4.12.7).
- **Hosted survey (student-facing):** `/r/[token]` (§4.15).
- **Branding & landing-page builder:** Settings → Branding & domain (§4.13.4).
- **Tickets & Help:** top-bar help menu + `/support` [OPEN location].
- **Notifications:** top-bar bell [DESIGN-ADD].
- **Login / SSO / MFA / unlock / invitation acceptance** pages (§4.16).
- **Finance (cost per completion):** nested in Billing (§4.14.4) [OPEN nesting].
- **Getting-started checklist** for new tenants [DESIGN-ADD, inspired by the Klaviyo onboarding checklist researched in chat].
- **Analytics → "1. Overall performance against benchmark" (bubbles) and "Subject" (master-row table), with population red shares:** Analytics → Benchmarks (§4.2A) [Call with Mo, 15 Nov 2026 (recording)].
- **Course → CAH2 mapping:** import step 3a + Students → Cohorts & lists (§4.6.1) [Call with Mo, 15 Nov 2026 (recording)].
- **Objectives step (first in campaign setup):** builder Setup guide → Goals / Goals page (§4.9.1 step 0) [Call with Mo, 15 Nov 2026 (recording)].

### 4.0A Changes agreed on 22 December 2026 (wins over older wording in §4)

Source: meeting of 22 Dec 2026 (`CHANGES/`), with defaults approved by Euan in chat the same day.

**Outreach (`/outreach`).** One menu area. The start page asks "What do you want to do?": send a survey, or send a one-off message. Next comes New or Follow-up. A follow-up starts with the same people. Surveys, one-off messages and automated flows keep their addresses. Completed surveys and sent messages carry a Create follow-up button. Every route makes a draft; nothing is sent.

**Home.** Three direct links: Plan a check-in campaign, View results of a completed campaign, Find students who need support. The ask field stays. The only suggestion chip is "I'm struggling to understand something".

**Audience (surveys and one-off messages).** Support lights are tick boxes, shown only when the people have been surveyed before. Subjects can be left out. A CSV of student IDs can be uploaded to leave people out. Channels are tick boxes for WhatsApp, Email and SMS (where switched on) with a short good-for and watch-for line. Hosted page is always ticked and cannot be changed.

**Survey purpose and targets.** "What are you wanting to use this for?" with TEF and League tables, one or both. Every question is asked either way. There is no completion target. Progression and use-of-skills targets are optional, show the existing benchmark, and carry a note that subject mix affects the score. This replaces §4.9.1 step 0.

**Questions.** The question list opens full screen, with each path as a large button. TEF and league-table questions have different colours; the split is a draft for Mohammed to check. Logic map is optional and never the default. Section names and short labels are limited to 40 characters.

**Analytics.** Replaces the tabs in §4.2A.
- Overview: response rate, progression, use of skills and earnings, one bubble each. No table and no subject detail. Each score shows its benchmark mark and the change on last year. Below them, "What needs attention" links to the students or subjects behind each point.
- Engagement: response rate, partly completed, fully completed. **A response is anyone who started.** The completion rate in §5.5 is unchanged. It also shows where students stop, a comparison of groups, how they answered, completions by day, and progress for every survey. Clicking a group filters the page, and students who have not started can be saved as a list.
- Subject and demographic: the table of §4.2A.2, with "Students needed to reach silver", the red shares of §5.1.8, and filters for gender, age, ethnicity and IMD only where the university supplies them.
- Subject and demographic also opens with a chart of points above or below benchmark for one indicator at a time, the red indicator shares, and a demographic comparison. All follow the filters, and the CSV holds group totals only.
- Individual students: replaces §4.7. Large percentages. The TEF light is the first column, with the whole cell coloured and split into progression, use of skills and earnings. Then student ID, name, course, timing, reason, suggested next action, other actions, adviser. A filter shows one indicator and only its actions. Earnings can be switched off. A second view lists students red for both TEF and league tables. One filter bar drives the whole page: support lights, red by indicator (§5.1.8), compare groups (subject, course, adviser or supplied demographics), who to contact first (light by timing, with students who have no adviser), main reasons, and the table. The filtered group can be exported, saved as a list, or turned into a draft message. Groups under 10 show no percentages. Every live export is audited.
- Ratings use Requires improvement, Bronze, Silver and Gold. Until OQ-MO-1 is answered no overall rating is shown. Each measure shows above, in line with or below benchmark (2.5 points either side, the published OfS line).

**Reasons.** "Looking for work" is split into "struggling to get interviews" and "struggling to get offers following an interview".

**Student Hub.** Students see "July 2025 graduate"; staff see the academic year, such as 2024/25. The account shows the course whose Graduate Outcomes survey is still to come. Jobs are not in Careers Hub. The main button uses the chosen button colour. The first visit is demonstrated from an invite link: code to the mobile on record, then a personal email confirmed by code. It is a demo and needs a security review before it is built.

**Graduate record for advisers.** Adds to §4.8. Notes and activity sits beside the page and never covers it. The record opens with contact buttons, then "Do this next" with one-click outcomes (No answer, Voicemail, Connected, Wrong number), "Before you call", how to contact them with consent for each channel, and "Help them sign in". A banner shows when a colleague is on the same case. A case can be handed over with a note, and the colleague must accept.

**Pinned summary and filling in the survey.** The lights, timing, course, last contact and last login stay in view while the record scrolls. "Fill in survey" opens the check-in as its own page beside Notes and activity. The adviser fills it in one question at a time, with number keys and moving on after each answer, or all on one page. Each answer saves at once and records who entered it and how. At the end they read the answers back, tick that the graduate confirmed them, and submit. Questions are read as written and no answer is suggested.

**Personal link and sign-in.** Every uploaded student gets a permanent link. It finds the account; a one-time code to a mobile or email on record opens it. A student without the link can sign in with a student ID, email or mobile. The reply never says whether a record exists. If their details have changed, staff check identity first. Settings, Single sign-on holds the choices. No codes are really sent yet.

**Build surveys and Send surveys.** Building (`/flows/library`) is separate from sending (`/flows/surveys`). A saved survey has questions, a preview, versions and a list of its sends. A send picks a saved survey and keeps that version. Edits made inside a send affect that send only. The builder is one page of question cards with sections on the left and no coloured side stripes.

**Reminder plans.** Each survey and flow asks "How hard should we push?": Light, Standard, High push or Custom. It shows the dates, the number of messages and the example cost. Always on: 48 hours between messages, consent checked before each one, and no reminders after someone finishes or opts out. The usual limit is set in Settings, Cohorts. Going over it is shown to the approver. A live send changes only after approval.

### 4.0B Changes asked for in chat on 22 December 2026 (wins over older wording in §4)

Source: chat with Euan, 22 Dec 2026. "Branded page" below means Student portal, and the sidebar item "Students" is now Profiles.

| Area | Where | What it does |
|---|---|---|
| Send a survey | `/outreach/send-survey` | Choose who gets it, who is left out, the survey (with preview) and the reminder plan. Creates a draft only. |
| Reminder settings | `/settings/reminders` | Plans, rules for opens, replies and silence, pauses, quiet times, limits, a plan per list, and a try-it-out panel. The 90-day lock, opt-outs, 48-hour gap and approval are always on. |
| Graduate Outcomes | `/students/graduate-outcomes` | When the official survey contacts each group, whether it can reach them, what to fix, and what staff can say. Readiness is about contact details only, never answers. The export is not the HESA return file. |
| Own reminder plan and rules | `/outreach/send-survey`, survey Reminders step, `/settings/reminders` | Day, time, channel and message for each reminder. Rules: if they do not open, open but do not answer, or start but do not finish within N days, then send a message, ask an adviser to call, or stop. The 48-hour gap, quiet times and opt-outs always apply. |
| Rewards | `/outreach/rewards` | Set up rewards, offer one on a survey, add {reward_details} to a message, and record who has been given theirs. For the university's own check-in only. |
| Cost range | top right of a survey or campaign | Lowest and highest cost for each person and in total, with a breakdown. |
| Benchmarks | `/settings/benchmarks` | Published benchmarks by subject and measure, typed in or from a CSV, with source and year. |
| Tasks and referrals | `/graduates/[id]` | Outstanding and completed tasks. Each has an input, an expected output and a recorded result. |
| Survey setup | `/flows/surveys/[id]/builder` | Four steps: Who gets it, Questions, Reminders, Check and publish. |
| Lists | `/students`, `/students/lists/new`, `/students/lists/[id]/edit` | Made from typed or picked conditions. Up to date or fixed. Used to send to or to leave out. |
| List report | `/students/lists/[id]/report` | Everything sent to the list, with results. Percentages hidden under 10 people. |
| My work | `/careers` | To do, call-back list, follow up, team workload. Whole team shows a row of faces: press one to see that person's work and call-backs. |
| Advisers | `/careers/advisers`, `/careers/advisers/[id]` | Tasks, cases, calendar, history, hours and cover. Move or take over work. |
| Student portal | `/hosted-page` | Edit with a live preview, Preview as a student, publish and go back to a version. |
| Overview tab | `/graduates/[id]/overview` | All data held about one person, every survey they were sent, and a download. |
| Individual students table | each row shows the TEF light, progression, use of skills and earnings as their own labelled columns, with time left drawn on one shared scale. Every heading sorts, filters (with counts), groups, moves and hides. Filters in headings also drive the charts, export, lists and drafts. Groups, a heat map of any two fields, saved views, full screen, and detail under a row. Ticked students can be drafted to, saved as a list or given to an adviser. Views and columns are saved in the browser in the prototype; the live system stores them per user and tenant. |

### 4.0C Changes agreed on 24 December 2026 (wins over older wording in §4)

Source: `CHANGES/24-DEC-26/`. C numbers match that list.

- **Send a survey (C01 to C10).** Surveys are labelled Default or Custom. Reminders start with two sliders (how often, and the most for each graduate). A small link opens the day-by-day schedule. The example cost stays top right with a breakdown on hover. Budget sits beside the sliders with the maximum cost in brackets, and warns when settings do not fit. Default length is 6 weeks. Channels can be turned off. A live campaign warns at 80% of budget and lets the budget be raised.
- **Rewards (C11 to C14).** No reward, the first graduates who respond, or a random prize draw. Two sliders set value and number, with a live total. The university chooses who gives them out. The university writes one reward line, such as "Be in for the chance to win 1 of 50 £20 Amazon vouchers". `{reward_details}` puts it into any message, the way `{first_name}` puts in a name. Each campaign report has a Rewards tab.
- **Message flow (asked for after the meeting).** Steps are joined by lines that can be drawn, removed and undone. "Check flow" follows every line and blocks review until each step is connected, nothing loops and every way through finishes. It also warns about messages less than 48 hours apart.
- **Lights (C20).** Progression and use of skills only. Both red is red, one red is amber, both green is green.
- **Analytics (C15 to C19, C21, C22, C24).** Overview shows a provisional label on each indicator and overall, always with the caveat, then subjects and groups below benchmark on two or more indicators. Subject and demographic is one table with a "Show by" choice. Individual students is one table with an indicator choice. Level, mode, taught or registered, and teaching institution filter every tab.
- **Lists, profile and upload (C23, C25, C26).** New list conditions for ratings, missing information, earlier surveys and portal use. Teaching institution and campus are on the profile and in the upload template.

### 4.1 Global shell (every portal page)

Layout from the mockup [MOCK]. Desktop grid: **left rail 180 px | main (fluid, content max-width ~1180 px, padding 32/40 px) | right AI dock 340 px**. The mockup canvas is 1440 px desktop.
- Production must stay **responsive**: the dock collapses to a drawer below ~1280 px, and the rail collapses to icons or a sheet below ~1024 px [DESIGN-ADD].
- Target WCAG 2.2 AA [SPEC-8NOV App. A §8].

**Left rail (sidebar):**
- **Brand block** at top: small RISE HE logo (32 px rounded square) + "RISE HE Portal" + tenant display name (mockup "Northbridge Institute").
- **Global search** sits under the brand block and above Home. The field says Search. `Ctrl+K` or `/` focuses it. An empty field lists create actions and recent queries. Typing searches the catalogue. Choosing a result only opens the screen. [Euan, 15 Nov 2026]
- The menu has three desktop states. **Rail** (default, 60px) shows icons. **Preview** opens the full menu on hover and pushes the page aside, so the menu never covers the content. **Open** pins that same width. The pinned width can be dragged from 200 to 400px. There is no Insight or Action label. The Ask RISE prompt card sits above Notifications when the menu is previewed or pinned, and is hidden on the icon rail. The search field grows and shrinks on the same 420ms curve as the menu. The prompt card waits until that open is underway, then rises in with the full question showing. A later question fades the words only. Notifications and Support stay in the footer. [Euan, 16 Nov 2026; prompt card, 24 Nov 2026]
- **Nav items** with lucide-style icons: Home, Analytics, Students, Traffic lights, Goals, Flows, Campaigns, Careers, Inbox, Branded page, Settings, Billing. Flows opens Flows and Flow Survey.
  - Active item uses `bg-sidebar-accent`; hover uses a tint; focus-visible shows a 2 px ring.
  - Items the user's role cannot access are **hidden**, e.g. Billing role sees only Billing; Careers sees Dashboard, Profiles (scoped), Traffic lights (scoped) and Careers.
- **Footer**: avatar initials (e.g. "RP"), name ("Dr R. Patel") and role ("University admin").
  - Clicking opens a user menu [DESIGN-ADD]: Profile, MFA, Notification preferences, Switch institution (if the user has multiple memberships), Sign out. Support stays a sidebar item only. The account menu does not repeat it as "Help and support".

**Top bar (sticky, 64px).** Left to right: the page title, then that page's actions, then Tours, Ask RISE and the university logo. Nested screens put a back control in front of the title. When a page has an as-of time, it sits on the same line as the title, not on a line of its own. The RISE wordmark is in the sidebar. The university logo stays at the far right of this bar. [Euan, 16 Nov 2026]
- **Global search** is in the left rail, above Home. It is not in this bar. [Euan, 15 Nov 2026]
- **Client university logo, far right** (`logo-bnu`, ~36 px high). The demo uses the official **Buckinghamshire New University** logo (bucks.ac.uk). Production uses the tenant logo from Settings → Branding. The RISE wordmark is the left brand; the university logo is the right brand [REQ-CHAT 9 Nov].
- **Environment/demo note.** Production shows it only for **Demo** and **Sandbox** tenants ("Sandbox · simulated sends only") and hides it otherwise [DESIGN-ADD].

**Right dock: "RISE HE Assistant"** (§4.17). Present on every page with page-specific context and suggested prompts.

**Page header pattern.** The title (about 20px/600) and the page actions live in the top bar. Those actions are 32px tall, 13px, with an 8px gap and a light outline; the navy action is last, and a view switch is one joined control. When the actions do not fit beside the title, the outlined actions fold into a **More** menu, right to left, until the title has room. The navy action never folds. A cost chip folds last, so its "Example" label is never cut. Nothing overlaps the title. There is no eyebrow, no second title band, and no purpose sentence under the title. The page content starts under the bar. The graduate record still has its tool rows (lights, phone, channel buttons) under the bar; the person's name is the top-bar title. Home has no bar. [Euan, 16 Nov 2026; heading controls, 24 Nov 2026]

**Global states (apply to every data view):**
- **Loading:** skeletons for cards, tables and charts (Pulse `skeleton.tsx`). Never show a spinner-only blank page.
- **Empty:** the `empty.tsx` pattern with a one-line explanation and the next action. Examples: "No graduates yet. Upload graduate data"; "No campaigns yet. Create campaign".
- **Error:** inline alert (`alert.tsx`) with a retry action and a correlation ID. Never leak another tenant's or student's data in errors.
- **Permission denied:** a 403 view ("You don't have access to this area. Ask your university admin."). Never use 404 to mask a missing role unless that prevents enumeration [DESIGN-ADD].
- **Stale data:** every metric shows an **as-of** timestamp (Europe/London, labelled e.g. "as of 15 Nov 2026 20:30 GMT").
- **Small numbers:** suppress or flag values below the min-n threshold [OPEN, configurable; default n<10 shows "n<10"] [DESIGN-ADD default].
- **Unknown/missing:** shown as "Unknown" / "Insufficient data", never as 0.
- **Toasts** (`sonner`) for saved/queued/failed actions.
- **Confirmation dialogs** (`alert-dialog`) for every send, publish, approve, deactivate, unlock, export with PII, or destructive action.

### 4.2 Dashboard (`#dashboard`, default landing for admin/analyst)

Purpose: the analyst's summary first, then a route into individuals (the "individual USP path") [REQ-CHAT 7 Nov; MOCK].

**Home page** [Euan, 24 Nov 2026]. Home is the executive start. The top bar is hidden on Home only: no greeting, campaign picker, Note, note count, Tours, Ask RISE button, or university crest. Those stay on every other page, and the icon sidebar stays. The first screen is the ask: the connected pill, **How can I help today, Euan?**, the ask field, the four action cards and the four suggestion chips, on a lilac, peach and mint wash that fades before the next section. The empty ask field fades between four real questions, and Tab fills the one on screen. Under that is **Pick up where you left off**, which collapses, with three items and no counts: Nursing nudge (draft), PGT 2025 (in review), and the phone-assist queue (open). Each card is a title, a status word, a pill and a date. Below that is a **Check-in summary** for 20 Oct – 9 Nov 2026, compared with Class of 2024 at the same campaign day: 842 fully completed (46.8% of 1,800), 0.47 completions per person invited, and the same 842 split by route (branded page 512, WhatsApp automated 268, careers-assisted 62, SMS not used). Then the campaigns in this window, and the four sent messages with how many people completed after each one. Those message counts are not a split of the 842. A line links to the 64 graduates who still need a verified Jisc date. The summary is example data, and these completions are the RISE check-in, not an official TEF figure. TEF outlook, University objectives, Overall, Jisc survey ready, Get started, the graduate outcomes summary, the KPI cards and the charts are not on Home. They stay on Analytics, Traffic lights, Goals and Campaigns. The four action cards and the chips open Ask RISE. Nothing is sent from Home.

**Home response rates** [Euan, 16 Nov 2026]. Withdrawn from Home the same evening: the organisation strip is four cards again, and this fifth card is not shown. The measure remains defined for later use. The withdrawn card was Response rates, after Jisc survey ready. It followed the campaign in the top bar. The figure is the share of everyone in that campaign who answered positively on both Progression and Use of skills. People who have not answered stay in the denominator. Earnings is not part of this count. A partial check-in counts only when both questions are already answered and positive. The lamp reads green at 60% or above, amber from 50%, and red below. There is no target mark. Class of 2024 has no check-in answers in the example, so that campaign shows no percentage. All campaigns adds Class of 2025, PGT 2025 and the nursing nudge, and says Class of 2024 is left out. The Overall card's Response rate line stays the completion figure. Goals keeps four cards. The home card opens Analytics → Metrics on the TEF lens.

**Header:**
- eyebrow "{TENANT} · {ROLE}"
- H1 greeting **"Good morning, {title surname}"**. Make it time-of-day aware (morning/afternoon/evening) [DESIGN-ADD].
- subtitle "Your graduate-outcomes overview for the {cohort} cohort." In demo tenants it also says "All figures are synthetic example data."

**Controls:**
1. **Flow Survey selector** (custom dropdown, `csel`). Outcome figures follow Flow Survey:
   - Options: "All campaigns ({n})" with total completions, then each campaign with its completed count. Mockup values: "2026 HE V2 · Main survey wave — 1,000 completed", "Non-completers · WhatsApp continuation — 104", "Careers phone-assisted follow-up — 58", "Postgraduate pilot · Branded page — 172".
   - In the mockup, choosing an entry jumps to that campaign's report (`#rep-cN`; "All campaigns" → `#reports`).
   - Production: selecting a campaign re-scopes **all** dashboard metrics in place, kept in the URL query (`?campaign=`), and offers an "Open report" link [ADMIN-9NOV UF-29: "Filter dashboard to a campaign"].
   - Add filters [ADMIN-9NOV §4 REQ-NAV-01 — PROD]: cohort, subject, graduation year, traffic-light / buffer status. Place them as chips beside the selector.
2. **"View reports"** (primary) → Reports.

**User card (metric strip):**
- Avatar + "Dr R. Patel · University admin · 2026 cohort live".
- Inline engagement counts: **Invited 2,486 · Completed 1,334 · In progress 216 · Need support 184**.

**KPI grid (8 stat cards, Pulse `stat-card`):**

| Card | Mockup value / sub-label | Production definition (§5) |
|---|---|---|
| Survey completions | 1,334 · "all campaigns · 53.7%" | unique completed ÷ unique invited |
| Progression | 71.3% · "highly skilled / further study" | Early RISE proxy (§5.1.1), labelled *proxy* |
| Skills use | 66.2% · "agree or strongly agree" | Likert 1–2 ÷ valid answers |
| Median earnings | £29,500 · "paid work, demo" | Band-based **estimate** labelled as such, or a numeric field if collected [OPEN] |
| Amber signals | 131 · "overall lens" | count of graduates with overall = amber (or the selected lens) |
| Red signals | 53 · "overall lens" | count with overall = red |
| Careers contacts | 312 · "calls · email · WhatsApp" | staff-initiated ContactEvents in period |
| Phone-assisted | 58 · "answers this cycle" | distinct CAREERS_PHONE_ASSISTED **completions** or answers. Label precisely; the mockup is ambiguous. Use "phone-assisted completions" [DESIGN-ADD clarification] |

- Cards are clickable and drill down to filtered lists (Profiles/Traffic lights).
- Add **timing-buffer risk counts** (Needs verification / At risk / Overdue) as a card or chip row [SPEC-8NOV §4; REQ-MEM]. These are **missing from the mockup, but required**.
- If the user switches lens on Traffic lights, the Amber/Red cards follow the lens; default is **overall** if enabled, else TEF [DESIGN-ADD].

**Quick tiles ("Open reports" row):** Reports — "Campaign progress"; Profiles — "2026 cohort list"; Traffic lights — "Support signals"; Campaigns — "Outreach & builder"; Careers queue — "Allocate support". Each is a link card.

**"Needs attention" list:**
- Up to 6 rows of Red graduates: name, subject, first reason, Red badge.
- "View all →" opens Traffic lights filtered "Red & Amber only".
- Rows link to the graduate record.

**"Recent activity" feed:**
- Latest 4 audit events visible to the role, e.g. "L. Chen exported Profiles CSV · Today 16:42"; "A. Khan logged a careers call"; "WhatsApp reminder wave sent · Yesterday · System"; "Dr R. Patel changed outreach buffer · 6 Nov · Settings".
- Link "View audit log" for admins [DESIGN-ADD].

**Chart "Progression by year":** line/bar of respondents' progression proxy by graduation year vs comparator.
- **Mandatory caption** with the comparator source. Mockup caption: "Illustrative provider comparator — not an OfS release."
- In production, show the actual source, release name and date, or "No licensed benchmark loaded".

**"Response funnel · all campaigns":** Invited 2,486 → Clicked 1,814 → Started 1,644 → Completed 1,334, with the footnote "Completed ÷ invited = 53.7%".

**"Subject-level picture" table:**
- Columns: Subject · Responses · Progression · Skills use · Future plans fit · vs comparator (pp, signed, coloured).
- Sortable, with each row drilling into a subject-filtered Profiles view.
- Show n per row and suppress small n.
- Show differences as **percentage points**.

**Also required, not in the mockup (PROD):**
- **Year-over-year** comparison toggle.
- **League-table lens** panel (parallel early proxies, never a claimed rank).
- **AI summary + suggested rating** card: needs human review and never overwrites RAG [SPEC-8NOV §4].
- **Admin overview branching diagram of flows**: a read-only mini-map of live campaign flows [SPEC-8NOV §4; REQ-CHAT 7 Nov "live journey/flow diagram"].

**States:**
- No campaigns → onboarding checklist.
- No benchmark → the comparator column hides with a note.
- W missing → buffer cards show "Needs verification".

**AI dock context:** "Using this page · Cohort overview". Suggested prompts: "Which subjects need attention?", "Draft a board summary". Example answer: "Film & media is 7.4 pp below the comparator on progression — the largest gap. 184 graduates are Amber or Red overall; 53 are Red."

**Home ask cards** [Euan, 16 Nov 2026]. The four cards under the ask field open Ask RISE, with the questions already written for them. Nothing is sent.

### 4.2A Analytics → benchmark views (Overall · Subject · population red shares) [Call with Mo, 15 Nov 2026 (recording)]

**Where it lives.** In portal-v2 navigation this belongs under **Analytics** (tabs Dashboards · Metrics · **Benchmarks** · Deliverability · Custom reports). Recommended placement [REC]: Analytics → Benchmarks gets two sub-tabs, **"1. Overall performance against benchmark"** and **"Subject"**, with the population red-share panel at the bottom of both. The Home/Dashboard keeps a compact version of the three bubbles linking here. The call did not fix the route; only the content and layout below were agreed.

**Labelling rules still apply:** these are **RISE early proxies** compared with the selected benchmark source, never official OfS results (§0.4 rule 3, §5.1.5). Every view shows the benchmark source, release and date, or the "illustrative comparator" caption in demo.

#### 4.2A.1 Tab "1. Overall performance against benchmark": bubbles, NOT a table
- **Three coloured bubbles in one row**, one per indicator: **Progression**, **Use of skills**, **Earnings**. **Do not render this as a table.**
- Each bubble shows:
  - the indicator name;
  - the **difference against benchmark** as large text with sign and unit, e.g. **"-4 percentage points"**;
  - small text: score %, benchmark %, n.
- **The whole bubble is filled with the rating colour** (e.g. the bronze colour when the indicator rates Bronze), from `RatingRuleSet.colour_map`. Until Euan's rules are approved, the bubble is neutral grey with the caption "Rating rules pending".
- **Beside each bubble**: "**X students till {next rating}**", e.g. **"9 students till silver"**. This comes from `students_to_next_rating` (§5.1.7). When the indicator is already at the top rating, show "Top rating reached". When the rules are pending, show "—".
- Clicking a bubble opens the Subject tab filtered to that indicator, sorted worst first [DESIGN-ADD].
- If a target was set in campaign Objectives (§4.9.1 step 0), show "Target: {rating}" under each bubble, with the gap in students [DESIGN-ADD, follows the call's "drive targets"].
- States:
  - no benchmark loaded → bubbles show the score only, with "No benchmark loaded";
  - n below the suppression threshold → "n<10";
  - no data → empty state "Results appear once graduates answer the survey".

#### 4.2A.2 Tab "Subject": stays a table, with master rows
- **Columns, in this order:** **CAH2 subject | Indicator | Score | Benchmark | Difference | TEF rating | Denominator | Students for next benchmark**.
- **Master row per CAH2 subject** (e.g. **"Computing overall"**). It is expandable (chevron) and has three child rows beneath it: Progression, Use of skills, Earnings. This makes the link between the subject and its three indicators visible. The master row shows the subject's overall rating and, under the Denominator column, the total n. Its other cells are blank or summary. How a subject's "overall" rating is derived from its three indicators is part of Euan's rules (OQ-MO-1); until then the master row shows "Rating rules pending".
- Controls:
  - Expand all / Collapse all;
  - sort by subject, worst difference, or most students to next benchmark;
  - indicator filter (all / one);
  - show unmapped courses link → the CAH2 mapping screen (§4.6.1 step 3a);
  - Export CSV (master and child rows flattened, with `rating_ruleset_version`).
- The TEF rating cell is a coloured pill from `RatingRuleSet.colour_map`. **Do not invent colour or rating rules.** They are owned by Euan (OQ-MO-1).
- Difference is shown in signed percentage points. Small n is suppressed. Subjects with no CAH2 code don't appear (see the "Unmapped" count in the header).

#### 4.2A.3 Bottom of both tabs: population red shares
- **One stat per indicator:** "% of population red on Progression", "% red on Use of skills", "% red on Earnings", each with count / n.
- **Headline stat, largest and first:** **"% where Progression AND at least one other indicator are red"** (§5.1.8), with count / n and a one-line caption explaining the rule.
- It honours the active subject filter. Clicking a stat opens Traffic lights pre-filtered to those graduates [DESIGN-ADD].

### 4.2B Analytics → Metrics (`/analytics/metrics`) [Euan, 16 Nov 2026]

This is the Head of Graduate Outcomes overview: where the university stands now. It is two sections. A light here is not an official TEF grade or a league rank.

**Performance.** A control labelled Goals: **TEF**, **League table**, **Both**. Both is the default when `?lens=` is absent. The address stores `?lens=tef` or `?lens=uni`. The control changes only the support standing:

- TEF: 127 red, 238 amber, 477 green of 842 answered. Need support is 365 / 842, **43.3%**. This uses finished surveys only. Another 94 part-finished students already show red or amber, so 459 people are listed as needing support.
- League table: 98 red, 271 amber, 473 green of the same 842. Need support is 369 / 842, **43.8%**.
- Both: the two standings, kept apart.

Red is the large figure. Amber and green sit beside it. Progression, skills use, future-plan fit and median salary stay the shared early proxies. They are not a second league-table score. Need support follows the lens. Opening a performance row leaves the query off, except Need support, which keeps `?lens=` when the lens is not Both.

**Completion.** This section does not follow the lens. The large figure is **842 fully completed of 1,800 invited**. A chart shows that split as a percentage of invited: fully completed 842 (**46.8%**), part-way 213 (**11.8%**), not started 745 (**41.4%**). Response rate and median time to complete sit here as the extra information. They are not rows in the performance table.

### 4.3 Reports (`#reports`)

**Header:**
- eyebrow "INSTITUTION ADMIN · REPORTS"
- H1 "Reports"
- subtitle "Key metrics across your portal and a report for every Flow Survey."

**Controls:**
- **Flow Survey selector:** same component as the Dashboard. Outcome figures follow Flow Survey. Deliverability can still show send figures, labelled by Campaign, Flow or Flow Survey.
- **"Export summary CSV"** (disabled in demo). Production: permissioned, audited export of the summary metrics with methodology version, filters and as-of.

**KPI cards (5):**

| Card | Mockup | Definition |
|---|---|---|
| Graduates invited | 2,486 · "across 4 campaigns (some invited twice)" | Sum of campaign invitations. Also show unique graduates invited [DESIGN-ADD] |
| Completed responses | 1,334 · "sum of campaign completions" | |
| Completion rate | 53.7% · "completed ÷ invited" | |
| Avg completion time | 8.1 min · "completed responses only, weighted" | |
| Careers contacts logged | 312 · "calls, emails, WhatsApp" | |

**"Campaign progress" table** ("Select a campaign to open its report"):
- Columns: Campaign (name + channel sub-label) · Status badge (Live/Closed/Draft) · Invited · Click rate · Started · Completed · Completion rate · Avg time · Target progress ("1,000 / 1,100" + mini bar).
- Each row links to the campaign report.
- For phone campaigns, click rate is "n/a".

**"How these metrics are defined" panel.** Copy it verbatim into the metric dictionary (§5.5):
- **Click rate:** graduates who opened their personal survey link ÷ graduates invited; not applicable to phone-assisted campaigns.
- **Start rate:** answered ≥1 question ÷ invited.
- **Completion rate:** completed ÷ invited. Completion of starters = completed ÷ started.
- **Average completion time:** mean minutes from first to final answer, completed responses only.
- **Target progress:** completed ÷ the campaign's completion target set by the team.
- **Not shown:** "WhatsApp read receipts are unreliable, so no 'unread' metric is reported."

**Required in production but not in the mockup** [SPEC-8NOV §4]:
- **Engagement state cards.** These are six **non-overlapping** states that **sum to 100%** of the audience: not sent/failed · delivered, read unknown · read, not clicked · clicked, not started · partially completed · fully completed.
- A separate **cumulative funnel**: sent → delivered → read → clicked → started → completed.
- **Careers Team Analytics** entry point (§4.12.7).
- **TEF / league-table export** buttons (permissioned).

**AI context:** "Using this page · All campaigns". Prompts: "Compare campaign completion rates", "Explain the denominators".

### 4.4 Flow Survey report (`#rep-c1…c4`, one per Flow Survey)

**Header:**
- "← Reports" back link
- eyebrow "FLOW SURVEY REPORT · {CHANNEL}"
- H1 campaign name
- date window (e.g. "14 Sep 2026 – 30 Nov 2026") + status badge
- "Export report CSV" (disabled in demo)
- "View flow" opens that Flow Survey on the Flow step

**Top menu:** Summary · People & progress · Results · View responses · Final report · Flow. Flow opens that Flow Survey on the Flow step, with Flow selected in the builder menu. The report tabs stay. Nothing on this menu sends.

**KPI cards:**

| Card | Example (rep-c1) |
|---|---|
| Invited | 1,840 "graduates in audience" |
| Click rate | 76.2% "1,402 ÷ 1,840 invited". For phone campaigns: "n/a · phone-led, no link" |
| Completion rate | 54.3% "1,000 ÷ 1,840 invited" |
| Completion of starters | 82.2% "1,000 ÷ 1,216 started" |
| Avg completion time | 7.8 min |

Sub-label rule: **always show numerator ÷ denominator under each rate.**

**Sections:**
- **Response funnel**, "Each stage ÷ invited": Invited 100% → Clicked link → Started → Completed, each with count and %. Phone campaigns omit "Clicked link".
- **Progress to target:** % + "1,000 of 1,100 target completions · 100 remaining". When over target: "107.5% … 0 remaining".
- **Outcomes among completers:** stacked bar or legend of Green / Amber / Red / **Insufficient data** shares (e.g. 70/14/6/10). State which lens is used [DESIGN-ADD: lens selector].

**Mockup campaigns (example data):**
1. 2026 HE V2 · Main survey wave (Branded page + WhatsApp, Live, 14 Sep–30 Nov 2026)
2. Non-completers · WhatsApp continuation (WhatsApp, Live, 20 Oct–30 Nov)
3. Careers phone-assisted follow-up (Careers phone, Live, 27 Oct–30 Nov)
4. Postgraduate pilot · Branded page (Closed, 1 Jun–31 Jul 2026)

**Add in production:**
- engagement-state cards (100%)
- buffer status counts for the audience
- cost per completion for this campaign (if the role permits, §5.11)
- drill-down from each funnel stage to the graduate list

### 4.5 Profiles (`/profiles`) and Students lists (`/students`)

`/profiles` is every graduate stored for the university. Storage is not the send cap. `/students` is the list library. The two URLs are not aliases. `/students/cohorts` redirects to `/students`.

#### 4.5.1 Students lists (`/students`) [Chat, 16 Nov 2026]

**Header:** H1 "Students". A Cards | List toggle. Primary action **Upload a list**.

Above the lists: how many lists, how many graduates are stored, the example allowance, how many lists still need a verified Jisc window, and how many lists a campaign already uses. Search by name or rule. Filter by type (Cohort or List) and by window (Verified or Needs verification). No tags and no favourites.

Each card or row: name, rule, kind, members / `list_allowance` with a bar, places left, answered, need support, suppressed, Jisc window, last allowed contact date, created date, and the campaigns that use it. Opening a list does not send. Settings stays a separate control.

- `/students/lists/[id]` shows usage (n of the allowance, places left) and the graduates on that list. A row opens the graduate record.
- `/students/lists/[id]/settings` edits the list name, Jisc window open date, source note, verified state, and last allowed contact date. Save is audited. It does not change a live campaign; that still needs a schedule revision (§4.13.3).
- Settings → Cohorts & timing is a rollup of these dates and links to the list settings page. Dates are edited in one place.

**Upload order:** file, then list name, then Jisc window and last allowed contact date. Confirm is refused when the file has more rows than `list_allowance`. The demo uses an example file and adds the list in memory.

Worked example, not seed data and not a price: five lists, about 2,000 graduates each, 10,000 records stored, 2,500 allowed per list. The demo shows the synthetic pool's real membership against the example allowance, so the card count matches the table.

#### 4.5.2 All students (`/profiles`)

**Header:**
- H1 "All students"
- The page says storage is not the send cap, and names the example list allowance.
- Each row shows which lists that graduate is on.

**Actions:**
- **"Export filtered CSV"** (secondary): exports exactly the current filter set; audited; data/admin roles only; PII columns need confirmation.
- **"Upload a list"** (primary): opens the list upload on `/students/upload` (§4.5.1).

The filter bar, table columns, bulk select and empty states below still apply to this directory. The import wizard (§4.6.1) is the file step of Upload a list.

**Count strip (5 tiles):** Total profiles · Active in campaigns · Completed · Need support · **Do-not-contact**.
- Mockup values: 1,000 / 840 / 1,000 / 184 / 12. The demo numbers are inconsistent ("Completed 1,000" = total), so **do not copy them**.

**Filter bar:**
- **Search** "Search name, ID or subject" (debounced, server-side)
- **Chips**:
  - **Cohort** (default current cohort, "2026 cohort" active)
  - **Subject** ("All subjects" dropdown)
  - **"Needs follow-up"** toggle (Amber/Red or open case)
- Add [ADMIN-9NOV REQ-PROF-01]:
  - Campaign
  - Engagement state
  - TEF lens / League lens colour
  - Buffer status
  - Owner/adviser
  - Answered via (origin)
  - Graduation year/month
  - Consent/suppression
  - "Missing data"
- Show the count label "Showing {x} of {N}".

**Table** (Klaviyo Profiles-like, virtualised scrolling for 1,000s of rows, scroll position preserved on return [SPEC-8NOV §4]). Mockup columns:
1. **Graduate**: avatar initial, name, student/record ID (e.g. "Amara A. · G2026-0001")
2. **Subject**
3. **Activity**: Employed / Self-employed / In further study / Looking for work…
4. **Answered via**: Branded page / Automated WhatsApp / Careers phone…
5. **TEF lens**: RAG badge
6. **League-table lens**: RAG badge
7. **View →** link to the graduate record

**Additional columns (column picker, PROD minimum per ADMIN-9NOV):** course · graduation year/month · campaign memberships/lists · engagement state · **buffer/timing badge (beside RAG, never merged)** · owner/adviser · last contact · consent/suppression flags.

**Row behaviour:**
- Clicking a row opens the graduate record.
- Checkbox **bulk select** enables "Add to list", "Assign to careers", "Add to campaign audience (draft)" and "Export selected". **Selecting never sends** [SPEC-8NOV].

**States:**
- No data → empty state with "Upload graduate data" and a link to the CSV template.
- Import in progress → banner with progress.
- Careers role sees only assigned/authorised graduates. Show "Showing your assigned graduates" so the restriction is obvious.

**AI context:** "Using this page · {cohort} · {n} shown". Prompts: "Who asked for careers support?", "Filter to missing data". Example: "12 shown graduates have at least one flag."

### 4.6 Profiles sub-screens

#### 4.6.1 Import wizard (not in mockup; PROD) [SPEC-8NOV §7; ADMIN-9NOV §5.4]

Steps:
1. **Upload:** CSV/XLSX (size limit, type sniffing, virus scan) and source label. The downloadable template lists the **client data file fields agreed on the call** [Call with Mo, 15 Nov 2026 (recording)]:

   | # | Field (template header) | Required | Validation |
   |---|---|---|---|
   | 1 | HESA SID/HUSID | Required if the university holds it; warn if blank | 13-digit HUSID format check [REC]; unique in tenant |
   | 2 | Student ID | **Required** | Non-empty; unique in file and tenant (duplicates go to linking) |
   | 3 | First name | **Required** | Non-empty |
   | 4 | Last name | **Required** | Non-empty |
   | 5 | Phone number | Required for WhatsApp/phone outreach; warn if blank | Normalise to E.164 (default region GB); reject unparseable |
   | 6 | Taught or registered student? | **Required** | `Taught` / `Registered` (mapped values allowed) |
   | 7 | Email | **Required** | Valid syntax; lowercase; duplicates flagged |
   | 8 | Course Mode (FT/PT) | **Required** | `FT` / `PT` (mapped values allowed) |
   | 9 | Course Level | **Required** | Detailed level preferred (e.g. "First degree"); otherwise `UG`/`PG`. Store detailed + derived band |
   | 10 | Domicile | **Required** | Value from the domicile list ([OPEN] which code list) |
   | 11 | Course Name | **Required** | Non-empty; used for the CAH2 mapping |
   | 12 | CAH2 subject | Optional ("if available") | Must match a CAH2 code or label. If blank, resolved via the course mapping (step 3a) |

   Graduation date, cohort and the consent source stay in the template as **additional fields** from earlier specs (needed by the timing engine and consent rules) [SPEC-8NOV §7].
2. **Map columns:** auto-match headers, require mandatory fields, preview the first 20 rows. Value maps for Course Mode, Course Level and Taught/Registered are stored in a reusable **ImportMappingProfile** [Call with Mo, 15 Nov 2026 (recording)].
3. **Validate (dry run, no writes):**
   - errors per row: bad email/phone, missing ID, invalid date
   - duplicates within the file and against existing records
   - consent source recorded
   - result shown as a downloadable error report
3a. **Map courses to CAH2** [Call with Mo, 15 Nov 2026 (recording)]: lists every distinct Course Name in the file that has no CAH2 subject in the file and no confirmed mapping. Each row shows course name, number of graduates, suggested CAH2 (from an existing mapping or name similarity, labelled "suggested"), and a searchable CAH2 picker. The user must confirm or choose; "Skip for now" leaves those graduates as **Unmapped subject**. Confirmed mappings are saved to `CourseCah2Mapping` and reused. The same table is editable later at **Students → Cohorts & lists → Course → CAH2 mapping** (or Settings → Institution if preferred [REC]), with history and an "Unmapped courses" count badge. Changing a mapping recalculates subject results and is audited.
4. **Review linking** (§4.6.2).
5. **Commit:** staged transactional load, idempotent re-run (`idempotency_key` = file hash + mapping version), with **rollback** available.
6. **Reconciliation summary:** source rows vs created vs updated vs rejected vs duplicates. Audited.

Other import rules:
- **Perlos/Purlos** (vendor name unverified) uses the same file-first pipeline. Export schema and samples are OPEN. No API.
- Imported historical answers keep their evidenced origin; otherwise `UNKNOWN` + missing-evidence flag; `ingest_method=file_import`.
- Imported historical channels stay `unknown` if not evidenced.

#### 4.6.2 Student linking (PROD)

A dedupe review queue lists candidate matches (same student ID / same email / fuzzy name + DOB if supplied).
- Actions: **Merge** (choose surviving values) or **Keep separate**. Every decision is audited.
- Matching keys: institutional student ID (primary), then other identifiers.
- Never auto-merge on name alone [DESIGN-ADD safety].

### 4.7 Traffic lights (`#lights`)

**Header:**
- eyebrow "INSTITUTION ADMIN · SUPPORT SIGNALS"
- H1 "Traffic lights"
- subtitle "One line per graduate. Select a row to open the individual responses behind it."

**Actions:** **"Methodology"** opens a side sheet with the versioned RAG rule set: definitions, thresholds, the illustrative £27k, the HE approval record, and the caveat "not official TEF grades or ranks".

**Lens chips** (single-select, except "Red & Amber only", which is an independent toggle):
- **Overall lens** (default on)
- **TEF lens**
- **League-table lens**
- **Red & Amber only**

Note under the chips: "Overall signal can be switched off in Settings". When overall view is **off**, the row wash follows the selected lens. There is no separate overall column [REQ-CHAT "toggleable on/off"; MOCK].

**Table columns:**
1. **ID** — student ID, mono.
2. **Name** — the TEF light pill, then the League table light pill, then the name. The whole row is washed with a light tint of the active light (overall view uses the worse of the two). A light that is not answered leaves the row untinted.
3. **Course**
4. **Timing** — the buffer badge, beside the support light and never merged into it. The header tooltip explains the runway before the official Jisc survey: overdue, at risk, on track, completed, and needs verification.
5. **Reason for TEF** or **Reason for League table**, switched by the lens. The header carries the Ask RISE star and the words "AI summary": a summary of that person's record, to be checked before acting. The cell is one line. Hover or keyboard focus lists the flags for that lens only.
6. **Suggested next action** — support only, never coaching Graduate Outcomes answers [ADMIN-9NOV REQ-TL-01].
7. **Other actions needed** — one extra support line for each negative answer that is not already the suggested next action, or "None".

- Course and timing can be filtered. Header click sorts. Columns can be dragged.
- The listed rows are the red and amber sample. Default sort is severity (Red first, then Amber), with timing as the tie-break.
- **Every row is clickable** and opens the graduate record [REQ-CALL 9 Nov].

**Reason vocabulary** (from mockup; codes in §5.2):
- "Not in highly skilled work or further study"
- "Future plans neutral or disagree"
- "Skills-use answer neutral or disagree"
- "Earnings below illustrative £27k threshold"
- "No flags"
- "Insufficient data"

**Indicator → TEF-level link (explain the colour)** [Call with Mo, 15 Nov 2026 (recording)]:
- Design basis: Euan's Loom video **"Designing Traffic Light Views for Student Reviews"** plus his text feedback. **The Loom has not been reviewed for this brief** (OQ-MO-2). Build to the rules below and revise when the Loom notes arrive.
- Every graduate row **and every subset/group row** (e.g. a subject or course subset) must **say which indicators drive its TEF-level colour**. Show indicator chips (Progression · Use of skills · Earnings), each coloured by its own status, beside the TEF colour, and a plain-language line built from `driving_indicators[]`.
- Copy pattern, from Euan's chat feedback: *"make the link clear - its red for TEF because skills is red and progression is red. So it would mean a red/bronze for that subset of the TEF cohort"*. In the UI, render e.g. **"Red for TEF because Use of skills is red and Progression is red, so this subset counts as red/bronze for the TEF cohort."** The "red/bronze" mapping label comes from `RatingRuleSet.colour_map` and shows "rating rules pending" until Euan's rules are approved.
- Opening a row keeps the same explanation at the top of the graduate record's traffic-light card.

**Footer caption (mandatory):** "Signals are RISE support indicators derived from survey answers — not official TEF grades or league-table ranks."

**Empty state:** "No signals yet — signals appear after graduates answer the survey."

**AI context:** "Using this page · Overall lens". Prompts: "Why is this graduate Red?", "Summarise Amber reasons".

### 4.8 Graduate record (`#r-G2026-00NN`, 24 example records)

**Header:**
- Back links "← Traffic lights" and "← Profiles". Production: one back link to the actual origin, preserving filters and scroll position.
- eyebrow "PROFILE · {ID} · {SUBJECT}"
- H1 name
- subtitle "{cohort} · responses captured via {origin}"

**Actions:**
- **"Assign to careers"**: opens an assign dialog (adviser picker with workload counts, or the unassigned queue; reason). Creates/updates the Case and Assignment. Audited and notifies the assignee.
- **"Log contact"** (primary): opens the **Log contact** dialog (see below).

**Tabs:** **Overview · Responses · Journey · Audit**. In the mockup they all scroll on one page; production uses real tabs with deep links.

**Overview tab:**
- **Profile card:** Course · Graduation (month year) · Assigned adviser · **Phone (C4 number)** + "fictional" tag in demo · Email.
- **Latest campaign response card:**
  - campaign name
  - "Completed {date · time BST/GMT} via {origin}"
  - "Progress 7 / 7 questions · 100% · 11.6 min"
  - status badge (Completed / Partial / Not started)
- **Quick actions card** (mockup: "Disabled in demo"):
  - **✉ Email**: opens a composer with templates. Consent check. Preview + confirm send. Logged as a ContactEvent.
  - **☏ Call {number}**: `tel:` link or a telephony integration [OPEN]. Starts a call-log draft with timer.
  - **✎ Leave a note**: note dialog.
  - Demo caption: "Nothing is sent or saved from this design."
- **Call summary card:** latest call with date, time, adviser, and summary text. The example mentions consent to contact confirmed.
- **Contact summary card:** counts for **Emails · Calls · WhatsApp · Notes**, plus **Last contact** (date + type) and **Next action** (type + due date).
- Add the **Buffer status card** [REQ-MEM; SPEC-8NOV App. A]: expected official window W + verification state, campaign start/end, intervention deadline I, remaining runway (days), owner, next action. It is **not in the mockup and is required**.

**Responses tab:** "Individual responses · {survey version} survey".
- Rows (mockup's 7-question demo set): Main activity · Using skills from my studies · Fits my future plans · Annual earnings band · Occupation coded as highly skilled · Life satisfaction (0–10) · Would like careers support · Answered via · Time to complete.
- Production: show **every answered question** of the survey version, each with its origin badge, assisted-by name, timestamp and revision history (expand).
- **Signals block:** TEF lens / League-table lens / Overall badges + **Why** list.
- Hint: "→ Recommended questions for this call are in the assistant panel on the right." When a record is open, the AI dock auto-surfaces recommended questions [REQ-CALL 9 Nov].
- **Phone-assisted answer entry** (PROD) for staff while on a call:
  - an "Enter answers" mode shows the remaining applicable questions (branching-aware) with answer boxes
  - saves to the shared SurveyState with `CAREERS_PHONE_ASSISTED` / `assisted_by`
  - RAG and metrics recalculate in real time and are never forced green [SPEC-8NOV §3.7]

**Journey tab:** "Campaign & survey history · Graduate engagement journey · oldest first". Vertical timeline grouped by date. Example events:
- Invitation email delivered
- Invitation email opened ("Illustrative open signal — opens are not always detectable")
- Reminder email delivered ("Link not yet clicked")
- WhatsApp reminder delivered ("Read receipt not available for this message")
- Survey link clicked ("From WhatsApp")
- Q1…Qn saved ("Progress n / 7")
- **Paused** ("Answers saved; left at Q4")
- **Resumed via Branded page** ("Continued from Q4 — no answers lost")
- Survey completed ("Thank-you page shown")

Times are shown in London time with a BST/GMT suffix.

**Audit tab:** "Audit log · London time (BST until 25 Oct, then GMT) · newest first". Each entry has icon, action, detail, actor (role) and time. Examples:
- Follow-up email sent
- Case status changed (Open → In progress)
- Note left
- Outbound call made ("12 min · consent to contact confirmed")
- Assigned to J. Brooks ("Unassigned → J. Brooks · Allocation rule applied · Dr R. Patel")
- Traffic light calculated ("Not set → Amber · System")
- Campaign response received
- Automated WhatsApp reminder sent ("Survey not yet started · System")
- Reminder email sent
- Survey invitation email sent

**Bottom metadata strip** [REQ-CALL 9 Nov]: Record ID · Source ("CSV upload · graduate-records-2026.csv") · Uploaded (date/time) · Graduation · Course · List memberships. Also show the counts campaign memberships, latest campaign + state, contact attempts and open tasks [ADMIN-9NOV MD-ADD].

**Log contact dialog** (PROD):
- **Channel**: Call / Email / WhatsApp / Meeting / Other
- **Direction**
- **Date/time** (default now)
- **Duration** (calls)
- **Outcome**: Connected / No answer / Voicemail / Wrong number / Replied
- **Consent to contact confirmed** checkbox
- **Summary**
- **Next action** + due date
- **Paste transcript/email/WhatsApp text** field → **"Extract with AI"** creates AiCaptureSuggestions (new phone/email, employer, job title, activity) that the user accepts or rejects field by field [REQ-MEM 8 Nov "AI capture and collation of contact information"]
- **Save** → ContactEvent + audit

**Graduate record AI dock:** "Call notes · {name} ({ID}) · {overall colour} · {first reason}".
- "Example suggestions · recommended questions": 3 questions generated from flags and activity. Mockup patterns:
  - "You said you're {activity} — what kind of role would make better use of your {subject} degree?"
  - "Which skills from your course would you most like to use more at work?"
  - "What would a role that fits your future plans look like in a year?"
  - "Would support with salary negotiation or finding higher-paid roles help?"
  - "How confident do you feel about your next step right now?"
  - "Would you like a follow-up appointment with a careers adviser?"
  - for Insufficient data: "Could you tell me your exact job title and main duties, so we can record your occupation?"
  - Green → "No flags — light-touch check-in."
- Button **"Save to contact history"**: saves the call notes as a ContactEvent after confirmation.
- Suggested questions must be **support questions, never coaching for official GO answers**.

**States:**
- Graduate not found or out of scope → 404/403.
- No responses → "Not started" with invitation history.
- Partial → progress bar + "Resume link sent {date}".
- Do-not-contact → red banner; quick actions disabled with the reason.

### 4.9 Campaigns (`#campaigns`)

Campaigns are omnichannel sends. They help events, careers contact and follow-up. They never collect survey answers and never send the survey link. Outcome figures stay on Flow Survey. Selecting or opening a campaign never sends.

**Header:**
- H1 "Campaigns"
- subtitle "Draft → review → approve → live. Selecting graduates never sends."
- Actions, least to most important: **Export all** (CSV, audited) · **List / Calendar** · **Create campaign** (primary).

**Create campaign** asks for name, purpose (required), and Omnichannel or Single message. Single message is one path with one message. Omnichannel allows up to 5 paths and 12 messages.

**Omnichannel canvas:**
- Path = one audience. Send to one list or several, unique count, Don’t send to.
- Messages: WhatsApp, Email, Branded page, SMS if that university has SMS on.
- Follow-up: not clicked, clicked, delivered with read unknown, or custom.
- Live preview, date, Review per message.
- Example cost for the current config, labelled as example planning figures.

**Review** checks purpose, consent, suppression, quiet hours, template approval, unique count and cost. Approve, then Schedule, each with confirm. Demo send stays simulated.

**Campaign report:** Overview, Recipient activity, Link activity, Deliverability. No completion, no Jisc ready, no survey answers.

Starter library: Recruitment drop-in and Event reminder.

**List:** search, status, purpose, channels, window. Columns: Campaign, Purpose, Channels, Status, Window, Delivered, Clicked, Next. Complete and Jisc ready stay off this list.

**Calendar:** same sends, same filters. A bar opens the canvas or the send report.

**AI context:** "Using this page · Campaign list". Prompts: "Draft a reminder message", "Describe a new campaign". The assistant stays in the dock. This page does not add a second composer. A draft stays a draft.

#### 4.9.1 Create campaign + review/approve (PROD, not in mockup) [SPEC-8NOV §3]

**Create Flow Survey** opens the full-page Setup guide on a new draft (`/flows/surveys/draft-new/builder`). Old check-in URLs `/campaigns/draft-new/builder` and `/campaigns/{c25,c24,pgt,nur}/builder` redirect there. The side drawer is not the Flow Survey entry. The Setup guide is the front door: name and audience, then Goals, Questions, Channels and timing, Test it, and Review.

**Create campaign** is the omnichannel send in §4.9. It does not open the Flow Survey Setup guide.

Steps that still apply, even though they are spread across the builder rather than a drawer:
0. **Objectives (new first step)** [Call with Mo, 15 Nov 2026 (recording)]: asks **"What TEF rating are you hoping to get for post-study indicators?"** (picker from the `RatingRuleSet` scale; "Not sure yet" allowed). Optional per-indicator targets (Progression / Use of skills / Earnings). On save the platform shows the **derived targets**: students needed to reach the chosen rating per indicator, overall and per CAH2 subject (§5.13). These targets then appear on the Overall bubbles, the Subject table and the campaign report. In portal-v2 this maps to the builder's **Setup guide → Goals** step and the **Goals** page, and must come **first** in the setup order. Mo will mock this step up for review later in the week of 16 Nov 2026. Until the mock is reviewed, labels and layout are provisional.
1. **Basics**: name, cohort, kind, completion target.
2. **Survey**: pick a survey version (e.g. 2026 HE V3), or "from library". A new Flow Survey draft starts from the Version 3 template.
3. **Audience**:
   - On the Setup guide, one list or several. The live count is the **unique** graduates across the chosen lists (a person on two selected lists counts once). The count cannot pass `Plan.list_allowance`; Save stays disabled and shows the count. The allowance figure is example plan data, not a signed price.
   - On Goals, who the campaign reaches is all stored graduates, or one list or cohort. That card shows the unique graduate count and the same example allowance. If Setup already saved several lists, Goals shows that saved unique count and does not drop those lists until the analyst changes the Goals choice.
   - Exclusions (do-not-contact, suppressed, completed elsewhere) still apply inside that audience. Subject, engagement and RAG filters remain available as a narrowing of the selected lists.
   - Conflict: the earlier brief line allowed several lists on every audience control. Goals stays the 13 Dec one-list choice, with the unique count shown. See `docs/DECISIONS.md`.
4. **Channels & routing**: branded page / WhatsApp / email / careers phone, routing policy (§5.6), templates.
5. **Timing**: auto-calculated start/end from the timing policy (§5.3), with a manual override needing a reason, reminder cadence (cooldown, cap, quiet hours) and stage reminders.
6. **Budget estimate**: 65p planning allowance × contacted (toggle × completed). Show provider-rate estimates separately.
7. **Review**: summary of recipients, routes, dates, unknown timing count, budget/usage, channel eligibility and consent exclusions.

States: **Save draft** → **Submit for review** → **Approve** (role-gated) → **Go live** (explicit confirmation) → Pause/Resume → Close.
- An approved live version is immutable; edits create a new draft version.
- The AI can pre-fill the campaign from plain English ("Describe a new campaign") and saves only as **draft**.
- Nothing on create, Setup, Goals, Schedule or Review sends to graduates.

### 4.10 Flow Survey (`#builder`)

Flow Survey is the current campaign builder, moved. Every step stays: Setup guide, Goals, Flow, Survey logic, Schedule, Preview & test, Review, Versions. Those eight steps read one survey graph for that Flow Survey. Reports stay: Summary, People & progress, Results, View responses, Final report. The report top menu also includes Flow, which opens that Flow Survey on the Flow step.

A new draft starts from the 2026 HE Version 3 survey (Appendix A). Main activity has 7 answers. Each answer leads to its pathway, then Reflection, then Closing. Reflection and Closing are stored once and used by all 7 pathways. Each Flow Survey id keeps its own graph (`draft-new`, `c25`, `c24`, `pgt`, `nur`). Editing one survey does not change another. Student Hub stays on the Version 2 demo until a later pass.

**Goals.** Keep the audience, objectives and success cards. Next sits at the bottom. Next stays unavailable until an audience is chosen, at least one objective is linked, and Completion and Jisc ready are valid. Next opens Flow. Nothing is sent.

The Flow Survey list keeps the current check-in navigator: List / Calendar, search, filters, columns Flow Survey · Channels · Status · Window · Complete · Jisc ready · Next, shortcuts, part-way banner, Export all. Create Flow Survey opens the Setup guide. Next still opens Setup, Review, People or Final report.

**Shortcut strip** (collapsible for the session). Four ways in, using the Flow Surveys already on the list:
- Finish the draft → builder, Setup guide.
- Open the Flow Survey that is in review → builder, Review.
- Open part-way graduates on the live Flow Survey → report, People, part-way stage.
- Show the gap after the live window → month calendar.

**Banner** (dismissible for the session): how many graduates on the live Flow Survey are part-way, with a link to those people.

**Filters:** search matches Flow Survey name and cohort. Window, Cohort, Channel and Status stay. No tags, folders, archive toggle, A/B switch, or conversion-metric picker.

**List columns:** Flow Survey · Channels · Status · Window · Complete · Jisc ready · Next. Complete shows the rate, the completed count, and the part-way count only once the Flow Survey has started. Jisc ready is a number only for live and completed Flow Surveys.

Add, without removing those steps:
- Min and max example cost, top right, for the selected audience.
- Separate example rates for hosted page, WhatsApp, email and SMS. Exact pence stay example data, dated as planning figures. £0.65 stays a planning allowance, not a tariff.
- Every survey message includes the survey link.
- Resume copy: start on WhatsApp, continue on SMS or the branded page, next unanswered question.

Answers write once on the Flow Survey. Home, Analytics, Traffic lights, Profiles, Careers and Goals read them. A Campaign click never creates an answer.

**Header:**
- eyebrow "INSTITUTION ADMIN · FLOW SURVEY"
- H1 "Flow Survey"
- subtitle "{flow survey} — static design of the check-in builder…"

**Actions:**
- **"Preview campaign"** → WhatsApp preview.
- **"Send demo communication"** (ghost): sends a test to **allowlisted internal recipients only** (sandbox/simulation). It sits beside Preview [REQ-CALL 9 Nov, "Klaviyo-like"].
- **"Save draft"** (primary).

**Left palette** (Messages journey). Groups:
- **Messages**: WhatsApp, Email, Branded page
- **Careers**: Phone-assist task, Assign adviser, Internal alert, Recalculate support light
- **Logic**: Time delay, Split, End

Drag a row onto a highlighted +, or click + and pick the same block. Dropping selects the step and opens its settings on the right. A click on the palette, then a click on +, does the same thing for a trackpad. Cards on the canvas are not free-dragged. Actions stay on the left. Alerts, History and Preview open on the right.

**Canvas** (Messages journey):
- An automatic vertical tree. A flow cannot be shoved into a messy layout.
- Each card reads as a sentence ("Wait 3 days · quiet hours 21:00–08:00", "If the survey has been started", "Otherwise").
- Every split has an Otherwise path that cannot be removed. Paths are ordered and first match wins.
- "+" on every edge, zoom, fit, pan and a minimap. Keyboard: Enter on a focused + or palette row.
- An unfinished step is dashed and counted on Alerts. Alerts jump to that step.
- History records who, when, what changed, and the old and new sentence.
- Preview walks one named example graduate through the path they would take, and shows the phone. Nothing is sent.
- Update status opens on **Draft**. It can submit for review. It cannot turn the Flow Survey Live. Approve and go live stay on Review, each with an explicit confirm. A live version stays immutable. Demo send stays allowlisted.

**Questions** (Flow, the default) is one column of question cards, laid out like a familiar form builder (Google Forms, Microsoft Forms). One switch above it reads **Questions · Logic map · Messages**. A summary card tops the column: how many questions and sections there are, the shortest and longest path a graduate can take, how many of the 8 TEF and league-table questions are on the flow (with "Add the missing ones"), and whether every answer leads somewhere. Problems open with "Show me", which opens and scrolls to the first question to fix.

Each section is a header card: "Section n of 10", its name (edited in place), and a plain-English line saying who reaches it, for example "Asked if Main activity is “Looking for a job”." Its ⋯ menu moves, duplicates or deletes the section. Version 3 is seeded as ten sections: Main activity; Employed / self-employed / volunteering; In education; Professional portfolio; Looking for a job; Looking to start a business; Applying to study; Other; Reflection; Closing. A slim list of sections sits to the left with question counts and a dot where something needs fixing. Clicking one jumps there and opens its first question. Sections follow the Zoho Survey builder walk in `docs/refs/zoho-survey-builder-wagoll.md`. A section is how the analyst organises questions. The graduate still gets one question per branded-page screen and one question per WhatsApp message. Option order stays the same on every channel.

A closed card shows the question as a graduate sees it: its number, the wording with tokens marked, the answers as radio options, and where it goes next ("Then → Job title", or "→ X" beside each answer when routes differ). A TEF / league tables tag marks a regulation question, which counts towards 100% complete. A question with an unconnected answer or no way in gets an amber edge and says why.

Click a card (or press Enter on it) to edit it in place. One card is open at a time and it stays where it was on screen. The open card has: the question number and tag; who is asked, with links to the questions that lead there; the question text, with a type menu beside it (Multiple choice, Text answer, 0–10 scale, End message; locked for Main activity and TEF questions); Personalise tokens; and the answers, each edited in place with "Add answer". Routing is one switch: **Go to a question based on the answer**. Off, one "After any answer, go to" menu sets the next question. On, each answer gets its own "Go to" menu. Main activity always branches. Turning the switch off on a branching question asks first, because the other routes are removed. Every "Go to" menu lists questions by section, numbered as graduates see them. The card footer holds **Preview** (the question as an example graduate sees it on Hosted page, WhatsApp, email, or SMS; nothing is sent), **Settings** (short label, section, what it is used for, which indicator it feeds from Appendix A, the stored data key and the WhatsApp format), Duplicate and Delete. A WhatsApp format problem shows on the card. On narrow pages the section list hides and answer menus drop under each answer.

Add question sits under the open card and at the end of its section (and in any empty section). It opens a small picker in place: Multiple choice, Text answer, 0–10 scale, End message, and any TEF and league-table questions not yet on the flow. The new question opens with its text selected, ready to type over. When the question above it has a single next step, the new question goes between them, so the flow stays connected. Duplicate does the same with a copy; a copy of a TEF question is tagged General. Deleting a question reconnects the answers that led to it to its next step, and says so. **Logic map** is the optional picture of the same questions and the same links. On the map, cards stay free-positioned: opening the map fits them in view, Tidy lays pathways in lanes, the analyst can drag a card, and an answer port can be dragged onto the next question. Selecting a card opens the same card editor beside the map. It closes when that card is left. The question list and the map stay in step.

Display logic and piping sit in the question editor. Main activity branches: each of the 7 answers opens its pathway section, then Reflection, then Closing. Follow-ups use question display logic, for example Skills reason only when Using what I learned is 3–5. Piping reuses earlier answers and known profile fields. Insert variable uses `{first_name}`, `{course_name}`, `{university_short}`, `{activity}`. A skipped mandatory question is not required, matching current completion rules. Each question editor shows Hosted page, WhatsApp, email, and SMS. SMS stays off unless that university has switched it on. WhatsApp format follows §11A.2. Survey logic stays the readable list of the same graph. Unconnected answers, unreachable questions, and dead ends still fail Review.

Leave out of RISE: public links, social, QR as the main send, randomising, JavaScript conditions, disqualification, quotas, CAPTCHA, IP restriction, file upload, signature, NPS, auto-translating locked HE wording, Zoho theme colours, publishing without Review.

**Survey logic** shows the same Version 3 questions and the same links. The step count is the live node count, not a frozen 46. Editing wording here updates Flow. Branch rules are read from the graph.

**Messages** is the send journey for this Flow Survey only: invite, wait, split, resume, email, phone. It uses the Klaviyo tree: left Actions, centre flow, right settings, Alerts, History, and one-graduate Preview. Drag an action onto a `+`, or click the action and then the `+`. A draft shows no live delivery counts. Every survey message includes the survey link.

Each question states its WhatsApp format (see §11A.2) and one purpose: Regulation / reputation, Feedback, General, or Business intel. **Add a question** holds the **Regulation / reputation** bank, then a blank choice, a text reply, a 0–10 number, and an end message. The bank holds the TEF and league-table questions from Appendix A (Main activity, Employment type, Job title, Self-employed title, Salary band, Estimated income, Fits future plans, Using what I learned), with their catalogue wording. A question already on the flow reads "On the flow" and selects it. One that is missing is added, unconnected, already tagged. The tag shows on the row and in the question editor. Changing a regulation question to another tag uses the same confirmation as delete.

Deleting a regulation question opens a modal. The copy says the question is for TEF or League Tables, and that removing it means those answers will not be collected. The checkbox "I understand this question is for TEF or League Tables" must be ticked before Delete enables. Cancel leaves the question. Other tags delete immediately. Removing a regulation question does not block publish. An indicator that needed it stays insufficient data (`MISSING_REQUIRED`, §5.2).

**Node config** (left panel):
- WhatsApp: the format sentence from §11A.2, template or session, body, reply labels, and the checks that are always on (consent, suppression, 48-hour cooldown, quiet hours).
- Email: subject, body, the same send checks.
- Delay: amount and unit, quiet hours 21:00–08:00 Europe/London, stop at the campaign end.
- Split: ordered paths, plain English ("If survey state is Started"). Read unknown is not "opened".
- Careers task: queue and assign rule. Branded page: survey version.

**Guided mode is the default experience; the graph is optional** [SPEC-8NOV §3.2]. The setup guide is the front door. After Goals, Flow is the workspace. On Flow, Questions open as one column of question cards, edited in place. Logic map is the optional graph of the same questions. Messages is the send journey, shown as the Klaviyo tree.

When a WhatsApp or email step is selected on Messages, a live preview sits with the editor. WhatsApp uses the phone mock. Email uses an inbox preview. Tokens fill for the chosen example graduate. The caption says it is an example graduate and that nothing is sent. Survey links stay opaque.

SMS is not a block on this canvas unless that university has switched SMS on. Default off.

**Schedule** is a builder step. It shows the planned or sent check-in messages by day, in lanes defined by survey state. Invite copy follows this survey’s Main activity message. Each send card opens a panel with Message, Checks and Preview. Checks are consent, suppression, 48-hour cooldown, quiet hours 21:00–08:00 Europe/London, and template approval. Sent cards on a live or completed version are read-only. Draft cards can be saved to the draft. A live version stays immutable; edits go to the draft. Phone-assist cards show the queue and assignment. They do not offer a graduate message. Draft, in review, and new campaigns show planned sends and "Nothing sent yet". They do not show another campaign's delivered or read figures. The panel is not a second composer. Ask RISE stays in the dock.

**Validation panel:**
- unreachable nodes, dead ends, missing destinations, loops, invalid choices
- template not approved
- missing consent rule
- Publish is blocked until the issues are resolved.

**Review:**
- Grouped checks, with Fix and View jumps to the step that needs work.
- Fails block Submit for approval. Warnings do not.
- Unconnected answers, unreachable questions, and dead ends fail and block submit.
- The objectives line uses this campaign’s linked goals.
- HE specialist review of the survey wording is required before go live (release gate 8). Submit for review can still happen while that warning is open. Approve and Go live stay blocked until that review is recorded. A demo record of that review is labelled as an example. It is not HE sign-off.
- The summary uses this campaign's unique audience, unknown Jisc window count, and channels.
- Draft: Submit for approval. In review: Approve. Approved: Go live, with confirm. Live: no submit. Each confirm says nothing is sent from that click, except the explicit go-live simulation.
- Journey Update status still cannot set Live.

**Test preview:** walk the graph for this Flow Survey. Example graduates include a business pathway. WhatsApp and the branded page use the edited wording. Preview walks one pathway on WhatsApp and the branded page, including a mid-survey channel switch onto the next unanswered question. Resume copy stays: start on one channel, continue on another. A path with an unconnected answer stops and says so. Nothing is sent.

**Also:**
- **Undo/redo** (Cmd+Z / Shift+Cmd+Z).
- **Version history**: draft vs live, publish → new version, in-flight graduates stay on their version.

**Survey question editor** (inside the Branded page node or "Edit survey"): question text, type, options, reorder, branch rules; "who sees this question and why".

### 4.10A Flows

Flows are triggered sequences. They sit above Campaigns, with children Flows and Flow Survey.

**List:** search, status, trigger, channels, last updated, entered. Create from blank or the starter library. Starters: Jisc date approaching, and Campaign clicked, no reply.

**Canvas** reuses the current journey pattern: left Actions, centre tree, `+` or drag, right settings, zoom, minimap, Alerts, History, Preview.

**Triggers:** added to a list, Campaign clicked or not clicked, Jisc date approaching.

**Filters** rechecked before each step: consent, opt-out, purpose, verified Jisc window.

**Actions:** WhatsApp, Email, Branded page, SMS if enabled, Phone-assist, Assign adviser, Internal alert, Recalculate support light, Time delay, Split, Start Flow Survey, Chase Flow Survey, End.

Start or Chase hands the graduate to the Flow Survey. The Flow Survey sends the survey link. The Flow never includes that link. Update status can submit for review. Live stays on Review.

`/careers/flow` stays Call routing.

### 4.11 WhatsApp preview (`#wapreview`)

**Header:**
- "← Flow Survey"
- eyebrow "INSTITUTION ADMIN · CAMPAIGN PREVIEW"
- H1 "WhatsApp preview"
- subtitle "How the WhatsApp reminder in {campaign} would appear to a graduate. Admin preview only — this is not a real chat and nothing is sent."

**Actions:** "Back to builder", "Send demo communication" (ghost, allowlist only).

**Phone mock:**
- business header "{University} Careers · Business account". The profile picture is configurable per university [OPEN, REQ-CHAT].
- date chip and bubbles with times. Example conversation:
  1. outbound: "Hi Amara 👋 It's {University}. How are things going since you graduated? Your 2-minute graduate survey is saved where you left off." + link `survey.{domain}/r/{token}` + "Tap to continue — or simply reply here."
  2. inbound: "Sure, I'll do it now" with ✓✓
  3. outbound Q1 with numbered options
  4. inbound "2"
- caption "Graduate view preview · example messages and times (BST)".

**"Message details" panel:**
- Campaign
- Node ("Send WhatsApp reminder")
- Audience ("840 not yet completed (No branch)")
- Template ("Survey reminder · personalised link")
- Consent ("Checked before sending")
- caption "Ticks and replies are illustrative; read receipts are not always available."

Production adds a **persona/record picker** to preview personalisation, plus email and branded page preview tabs [DESIGN-ADD].
### 4.12 Careers workspace (`#careers`, `#queue`, `#caseload`, `#alloc`)

**Context.** Careers is a **separate CRM-style operational workspace for advisers** [REQ-MEM 8 Nov]. It has overview numbers, prioritised tasks, people to contact, CRM monitoring, logging of calls, emails and WhatsApp, and AI capture of contact info.

**Sub-tabs (shared tab bar on all four careers screens):** **Overview · Team queue · My caseload · Allocation flow**. Production adds **Outreach** (§4.12.5), **Phone assist** (§4.12.6) and **Team analytics** (§4.12.7).

#### 4.12.1 Overview (`#careers`)

**Header:**
- eyebrow "INSTITUTION ADMIN · CAREERS"
- H1 "Careers"
- subtitle "Allocate graduates who need support and see your team's progress."

**Actions:** "View my caseload", "Allocate graduates" (primary) → Allocation flow.

**KPI cards:**
- Open cases (184, "Amber or Red")
- Due this week (37, "follow-ups scheduled")
- Contacted (312, "calls, emails, WhatsApp")
- Phone-assisted answers (58, "entered during calls")

**"Team queue · top priorities"** table (8 rows), with "Full team queue →" link:
- Columns: Graduate (name + subject) · Need (reason) · Owner · Next action (channel · date, e.g. "Call · 10 Nov") · Signal badge.

**"Team workload"** bars: per adviser case counts (A. Khan 52, J. Brooks 47, M. Osei 44, Unassigned 41), with "Allocation flow →" link.

**"Answers by channel"** card: Branded page 986 · Automated WhatsApp 248 · Careers phone 58 · Careers email 27 · Careers WhatsApp 15, captioned "Each answer is attributed to one channel only — no double counting." This uses CurrentAnswer counts by `answer_origin` (§5.4).

**AI context:** "Using this page · Careers team". Prompts: "Balance the workload", "Suggest questions for a call". Example: "Unassigned cases: 41. A. Khan has the heaviest load."

#### 4.12.2 Team queue (`#queue`)

**Header:**
- H1 "Team queue"
- subtitle "Every graduate awaiting careers support, across all advisers."

**Actions:** "Export queue" (audited), "Open allocation flow".

**Filter chips:**
- **All owners** (dropdown: each adviser, Unassigned)
- **Red only**
- **Due this week**
- **Unassigned**
- Add buffer status (At risk / Overdue) [REQ-MEM] and Case status [DESIGN-ADD].
- Count label "Showing {x} of {N}".

**Table columns:** Graduate · Need · Owner (incl. "Unassigned") · Next action · Signal. **Add a Buffer badge column beside Signal** (required).

**Row actions** [DESIGN-ADD]:
- open record
- assign/reassign (dialog; reassignment never moves historical credit)
- log contact
- change next action
- close case (with outcome)

Bulk: assign selected, start outreach (§4.12.5).

#### 4.12.3 My caseload (`#caseload`)

**Header:**
- eyebrow "… CAREERS · {USER NAME}"
- H1 "View my caseload"
- subtitle "Students assigned to you personally — separate from the full team queue. {n} students."

**Actions:** "Export my caseload", "Open allocation flow".

**Table:**
- Columns (exact, [REQ-CALL 9 Nov]): **Student name** (+ ID) · **Course** · **Graduation year** · **Graduation month**.
- Each row has a "⋮⋮" drag handle. The mockup shows a static "follow-along" position indicator ("Position 5 / 11 · Visual guide only").
- Production: manual priority ordering via drag (keyboard alternative), persisted per adviser [DESIGN interpretation of the requested indicator; OPEN if more is meant].
- Add columns via the picker: signal, buffer, next action, last contact.

**Empty state:** "No students assigned to you yet."

#### 4.12.4 Allocation flow (`#alloc`)

**Header:**
- H1 "Careers allocation flow"
- subtitle "How graduates needing support are routed to your careers advisers."

**Actions:** "Edit rules" (opens the rule editor), "Publish allocation" (primary, confirmation, audited, versioned).

**Chip:** cohort ("2026 cohort"). Summary line: "2 sources · 4 rules · 4 destinations · 184 graduates routed".

**Canvas** (node-and-connection, **a true flow, not kanban** [REQ-CALL 9 Nov]). Three columns, **Source → Rule → Adviser**:
- **SOURCE** nodes: "Red · needs support · 53 graduates", "Amber · check-in · 131 graduates".
- **RULE** nodes (ordered), each with a matched count:
  - "Asked for job support · 62 matched"
  - "Priority subjects · Nursing, Engineering · 47"
  - "Earnings below £27k (demo) · 44 matched"
  - "All other Amber · 31 matched"
- **ADVISER** nodes:
  - "A. Khan · 52 assigned"
  - "J. Brooks · 47"
  - "M. Osei · 44"
  - "Unassigned queue · 41 waiting"
- Curved connectors between nodes.

**Summary cards:**
- Routed 184 ("Red 53 + Amber 131")
- Assigned to advisers 143 ("77.7% of routed")
- Unassigned 41 ("10 overflow + 31 other Amber")
- Rule order "First match · each graduate follows one path"

**Rule editor (PROD):**
- Conditions on RAG colour/lens, subject, flags, the "would like careers support" answer, buffer status and graduation month.
- Destination: adviser or queue.
- Optional per-adviser capacity; overflow goes to Unassigned.
- Behaviour:
  - **Preview** shows counts before publishing.
  - **Publish** creates Assignments effective now; existing manual assignments are kept unless "re-route all" is chosen [DESIGN-ADD default].
  - Assignment never sends messages.

#### 4.12.5 Outreach to non-completers (PROD; not in mockup) [SPEC-8NOV §3.6]

- **List and filters:**
  - Filters: Not started / Incomplete (partial), campaign, assigned-to-me / team.
  - Columns: last response/contact, saved progress, channel availability, next scheduled reminder, assignment, buffer status.
- **Selection:** individual or bounded batch (configurable max).
- **Compose:**
  - approved template + personalisation fields
  - per-recipient rendered preview
  - protected resume link
  - exclusions list with reasons (opted out, no consent, completed since selection, outside the WhatsApp 24h window with no approved template)
  - batch count and cost estimate
- **Send:**
  - explicit "Send to {n}" confirmation
  - re-check at queue time
  - idempotent batch key
  - shared reminder ledger dedupes against automated reminders
- **Results:** per-recipient queued/sent/delivered/failed/suppressed, written to the contact history.

#### 4.12.6 Phone-assisted completion queue (PROD) [SPEC-8NOV §3.7]

- List of **partial** responses, prioritised by buffer runway and RAG.
- Open a record → contact number + call action + "Enter answers" form (remaining applicable questions only) → save. RAG and metrics update in real time.
- `answer_origin=CAREERS_PHONE_ASSISTED`, `assisted_by` = the signed-in staff member, timestamped.
- Equivalent entry modes exist for **email-assisted** and **WhatsApp-assisted** answers (CAREERS_EMAIL_ASSISTED / CAREERS_WHATSAPP_ASSISTED).

#### 4.12.7 Careers Team Analytics (PROD) [SPEC-8NOV §11]

- **Who sees what:** admins and the data team see the whole team; careers staff see **own activity only**.
- **Filters:** date range, campaign, cohort, team, staff member. Drill-down to events.
- **Metrics per staff member:**
  - CRM entries created
  - logged calls (manual vs provider-confirmed)
  - questions answered with phone assistance
  - questions answered with message/WhatsApp assistance
  - outreach sent (sent/delivered/failed)
  - cases assigned/open/closed
  - unique graduates helped
  - assisted completions
  - pending tasks + queue age
  - end-to-end funnel (assignment → first contact → assistance → submitted → closure)
- **Rules:**
  - Answers are deduped by logical identity.
  - Automated and self-service answers are excluded from staff credit.
  - Reassignment never transfers past credit.
  - Missing instrumentation shows N/A, not 0.
- **Presentation:** label "Workload view — not a performance score". No leaderboard.

### 4.13 Settings (`#settings` + 7 panels)

**Header:**
- eyebrow "INSTITUTION ADMIN · SETTINGS"
- H1 "Settings"
- subtitle "Manage your institution's account, team and data."

**Left sub-nav (7 items):** Institution · Users & roles · Cohorts & timing · Branding & domain · Security & SSO · Data & GDPR · Audit log.

**Every panel:** Edit → form → Save with a diff summary. Changes are audited (before/after) and validated server-side, and an unsaved-changes guard applies.

#### 4.13.1 Institution (`#set-inst`)
| Field | Mockup value | Rules |
|---|---|---|
| Institution name | "Northbridge Institute (fictional)" | Required; legal + display name |
| Primary admin | "Dr R. Patel · Head of Graduate Outcomes" | Picker from active admins |
| UKPRN | "10099999 (example)" | 8 digits, optional |
| Timezone | Europe/London | Default; display only for MVP |

Add [DESIGN-ADD]: contact email for graduates, careers web page URL (used in survey closing, e.g. `https://example.edu/careers`), privacy notice URL.

#### 4.13.2 Users & roles (`#set-users`)

**Table:** Name · Role · Last active · Status. Mockup rows (example data):

| Name | Role | Last active | Status |
|---|---|---|---|
| Dr R. Patel | University admin | Today | Active |
| L. Chen | Data team | Yesterday | Active |
| A. Khan | Careers team | Today | Active |
| S. Morgan | Billing | — | Invite expires in 5 days |
| P. Ward | Careers team | 96 days ago | **Locked · 90 days inactive** |

**Actions (PROD):**
- **Invite user** (email, role, careers scope)
- resend/revoke invite
- change role
- **Unlock** (for locked accounts, with reason; does not restore revoked roles)
- **Require re-verification**
- **Deactivate** (immediate session revoke)
- remove

The last-admin guard blocks removing or demoting the final admin. Status badges: Active / Invited (expiry countdown) / Locked · 90 days inactive / Deactivated.

#### 4.13.3 Cohorts & timing (`#set-cohort`) [REQ-MEM 8 Nov; SPEC-8NOV §6]
| Field | Mockup value | Rules |
|---|---|---|
| Current cohort | "2026 graduates · 1,840 records" | Cohort switcher + "New cohort" |
| Expected official survey window | "December 2026" | Per-graduate W. A cohort default may be set but needs **verification state + source reference**. Unverified → Needs verification |
| Outreach buffer | "4 months (recommended 3–6)" | Integer months B. "3–6" is an example range, **not a locked default** |
| Deadline alert | "14 days before campaign end" | `deadline_alert_days` |

Add: intervention lead time **L** (days), campaign duration **C** (days), at-risk runway threshold.

**Plain-English calculation preview before save.** Example: "Window opens 1 Dec 2026 → intervention deadline 1 Aug 2026 (4 months before) → campaign must end by {I − L} → campaign starts {end − C}".

**Where dates are edited:** each list's Jisc window, source, verification and last allowed contact date are edited on `/students/lists/[id]/settings`. This settings panel lists every list and links there. It does not keep a second copy of the dates.

**Change flow:** an impact preview lists affected graduates and campaigns. Confirmation creates a new TimingPolicy version, recomputes statuses, and **never silently changes an approved live campaign**; that requires a schedule revision. Careers roles see this panel read-only.

#### 4.13.4 Branding & domain (`#set-brand`)
| Field | Mockup value | Rules |
|---|---|---|
| Logo | "northbridge-logo.svg" | Upload PNG/SVG. **SVG must be sanitised or rasterised**; validate type/size/dimensions. Used top-right in the portal and on branded pages |
| Primary colour | #16264D | Colour picker + **contrast check** (WCAG AA) |
| Survey domain | "survey.northbridge.example · CNAME verified" | Custom domain flow (§6.5): add hostname → show TXT + CNAME records → Verify → status chip |
| SSL | "Active (example)" | Managed cert status + expiry |

**Landing-page builder (PROD):** theme, logo, welcome text, privacy notice, accessibility/contact info, opt-out route; **mobile / tablet / desktop preview**; draft → publish versions.

**WhatsApp sender profile:**
- per-university **profile picture** [OPEN, REQ-CHAT 8 Nov]
- display name
- number ownership: the university should own the WABA/number, with RISE managing a subaccount [internal onboarding notes; OPEN]
- "disposable per-uni number" for liability isolation was discussed [OPEN]

#### 4.13.5 Security & SSO (`#set-sec`)

Toggles (switch rows, all shown **on** in the mockup):
1. **SAML / OIDC single sign-on**: "Via your institution identity provider". Opens the SSO config page: protocol, metadata upload/URL, entity ID/issuer, ACS/redirect (copyable), cert rotation, verified email domains, **Test connection** (must pass before Activate), Enforce SSO toggle.
2. **Lock accounts after 90 days inactive**: "Admins can unlock or require re-verification". **The 90-day rule is confirmed.** The toggle is shown in the mockup, but production must **not allow disabling it**: render it locked-on with an info tooltip [REQ-CALL 8 Nov: "confirmed requirement, not a suggested default"].
3. **Show overall traffic light**: "Combine TEF and league-table lenses". Controls the Overall lens visibility tenant-wide.

Add: MFA required for local logins (default on) [DESIGN-ADD]; session timeout [DESIGN-ADD].

#### 4.13.6 Data & GDPR (`#set-gdpr`)

Toggles:
1. **Consent check before careers outreach**: "Channel preference is not treated as consent". Default on, and **cannot be turned off for messaging sends** [DESIGN-ADD safety]. The lawful basis per purpose is configured here.
2. **Retention: delete raw responses after 24 months**: "Aggregates retained for reporting". Configurable months; a scheduled deletion job writes an audit summary.

Info row: "Data import: CSV upload or live connection — configured with your RISE onboarding contact." Add **Live connection** status card [OPEN scope].

Also add: subject access request export, erasure request (with legal hold check), DPA/DPIA documents links, subprocessor list [DESIGN-ADD per SPEC-8NOV §8].

#### 4.13.7 Audit log (`#set-audit`)

List: action · actor · timestamp. Examples:
- "L. Chen exported Profiles CSV · 8 Nov 2026 · 16:42"
- "Dr R. Patel changed outreach buffer to 4 months · 6 Nov 2026 · 10:05"
- "S. Morgan invited as Billing · 4 Nov 2026 · 09:12"

Production:
- filters (actor, action type, date, target), search
- export (admin only, audited)
- before/after detail drawer
- append-only, with no edit/delete UI

### 4.14 Billing (`#billing`)

**Header:**
- eyebrow "INSTITUTION ADMIN · BILLING"
- H1 "Billing"
- subtitle "Your institution's plan, usage and invoices." (demo: "Illustrative figures — no payments can be made here.")

**Action:** **"Change plan"** (primary). Opens a plan-change preview: old/new price, VAT, allowances, effective date, proration/contract implications. Contract-bound changes become a **PlanChangeRequest** for approval, never an instant charge.

**Sub-tabs** (Klaviyo billing IA): **Overview · Payments & invoices · Preferences**.

#### 4.14.1 Overview

**"Billing details" card** with an "Edit" button:
- Account
- Plan ("Graduate Outcomes · Standard" + "Change")
- Billing cycle ("1 Sep 2026 – 31 Aug 2027")
- Payment method ("Invoice · PO-0000 (example)" + "Update")
- Cost per completion ("£0.65 planning basis")

**"Plan usage · This cycle"** slim bars:
- Stored graduates (not capped by the list allowance; the worked example is 10,000)
- Per list: example allowance 2,500 graduates. Each list has its own bar. A campaign's unique audience uses the same allowance
- WhatsApp messages 3,120 / 5,000
- Completions 1,334

The 2,500 figure is example plan data, not a signed price.

#### 4.14.2 Payments & invoices

**Invoices table:** Invoice · Date · Description · Amount · Status. Example rows:
- INV-2026-0091 · 1 Nov 2026 · WhatsApp usage · October · £148.20 · Due 1 Dec
- INV-2026-0074 · WhatsApp usage · September · £96.40 · Paid
- INV-2026-0051 · Annual plan · Standard · £9,600.00 · Paid

The example amounts are synthetic and do **not** reflect pricing (§5.12). Add a PDF download link (authorised) and payment history.

#### 4.14.3 Preferences

Billing contacts, invoice email, PO required, VAT number, billing address [DESIGN-ADD fields; Klaviyo IA].

#### 4.14.4 Finance / cost per completion (PROD; nesting OPEN) [SPEC-8NOV §3.1]

- **Budget allowance** 65p × contacted (toggle: × completed) and **provider actuals** are shown **side by side, never summed**.
- Line statuses: estimated / pending / actual / reconciled.
- Cost per completion = attributable ÷ unique completed; "n/a" when the denominator is 0.
- VAT is shown separately.
- The university sees only its own exposure, never RISE margin or other tenants.

**AI context:** "Using this page · Billing". Prompts: "Forecast WhatsApp spend", "Explain cost per completion". Example: "Profiles at 73.6% of plan allowance."

### 4.15 Hosted student survey (`/r/[token]`, PROD; preview card in the mockup)

University users see this as **Branded page**: the sidebar, filters, charts, messages and the editor at `/hosted-page`. The address stays `/hosted-page`. A web answer is still stored as `HOSTED_PAGE`, and `channel_strategy` still uses `hosted_page`.

- White-label, **mobile-first**, served from the shared app on the tenant's survey host [SPEC-8NOV §3.3].
- **Layout:** university logo and name, greeting with first name ("Hi Amara, how are things since graduating?"), progress "Question n of N · your answers are saved as you go", one question per screen, large option buttons, **Continue**, Back.
- **Branching** via `plan(ans)` (Appendix A). Dynamic wording via `activityNoun`.
- **Autosave** per question to SurveyState; resume at the next unanswered question from any channel.
- **Footer:** privacy notice, contact, accessibility statement, opt-out / contact preferences.
- **Completion:** thank-you page + careers support offer + neutral GO information pointing to graduateoutcomes.ac.uk. **No coaching of GO answers.** All pending nudges are cancelled.
- **Token states:** expired → "This link has expired — request a new one" (sends a new link only via a consented channel after verification); revoked/invalid → generic message (no enumeration); already complete → "Thanks, you've already completed this".
- **Accessibility:** keyboard operable, screen-reader labels, WCAG 2.2 AA contrast; the life satisfaction 0–10 scale is an 11-option control.

### 4.16 Auth pages (PROD)

Use the Pulse split-layout login (dark brand panel ~52% + light form panel; kit `04-ready-to-use/login-page.tsx`), rebranded to RISE HE with the tenant logo.

Flows:
- email + password + MFA
- **"Sign in with {University} SSO"** (auto-redirect when SSO is enforced)
- invitation acceptance (set password/MFA or SSO link)
- forgot password (enumeration-safe; not allowed when SSO is enforced)
- **Locked account** page: "Your account was locked after 90 days of inactivity. Ask your university admin to unlock it or verify your identity." → secure re-verification flow
- tenant picker for users with multiple memberships

### 4.17 RISE HE Assistant (right dock, every page)

**Chrome** (Klaviyo Composer look [REQ-MEM 8 Nov]):
- header with sparkle icon, title **"RISE HE Assistant"**, ▾ (collapse), "Demo" badge (demo tenants), **＋** (new chat), **⤢** (expand to full-width), **×** (close; reopens from a floating button).
- **context chip** "Context: {page}" (v2 label; the brief previously said "Using this page · {context}"). Removable. Clearing it leaves that page out of the next answer. Changing page turns it back on [SPEC-8NOV App. A].
- greeting/answer cards with "Example answer / Preview" in the demo, plus copy and the relative time.
- "Suggested prompts for this section" (2 per page; table below).
- **composer input** "Ask RISE, @ to mention". The ＋ button inserts `@` and opens the same menu as typing `@`.
- footer disclaimer: "The RISE assistant uses AI and can make mistakes, so check its sources. It never sends or publishes anything without your confirmation."

**@ mentions** [Euan, 16 Nov 2026]. One menu for the dock and the Home ask box. The menu only lists records this role could already open. The demo user is the university admin, so the sample lists the full set. A careers user, when roles exist, only sees assigned or authorised graduates.

| Group | What it attaches | What the answer must say |
|---|---|---|
| Students | Graduates already in the portal search | Course, traffic light, timing buffer, adviser, consent. No phone number on the chip or the hover card. A suppressed graduate is not drafted a message |
| Staff | Portal users, plus careers advisers who have no login | Role and status. Locked, invited and deactivated people cannot take a case |
| Campaigns | Every campaign, not only recent ones | Status, audience, channel, dates. Mentioning a campaign does not send it |
| Data | Metrics, lists, cohorts, goals and import files | Denominator, what is missing, and the as-of time. A metric is an early RISE proxy. Salary stays a band. A list (who a campaign can include) and a cohort (the timing record) stay distinct even when the names match |

- Bare `@` shows records on the current page, then **Add a file**, then a hint to keep typing. A query shows the four groups. An empty group still shows its heading ("No students match", and the same for the others).
- Choosing a result removes the `@` query and adds a chip above the text (up to 8). The sent message shows the chips, then the words. Backspace on an empty box removes the last chip.
- A file chip shows the name and size only. The file is not uploaded. The answer does not open it and does not follow instructions inside it.
- An unambiguous name typed without `@` still resolves ("Amara"). A word that matches more than one record ("Marketing") does not.
- The reply leads with one sentence, then the figures, then the limit of the data, then **Nothing was changed.** Chips in the reply open the existing screen. A short step log appears only after those steps finish ("Worked for Ns"). Stop ends the reply early and still changes nothing.
- The next suggested question sits in the empty box and keeps "Don't send". Tab fills it in and does not send.
- If the words ask to send, assign or change a traffic light, the reply describes the draft and stops. It does not open the send dialog.
- The thread stays in the browser while you change page. New chat clears that thread only. There is no share link, chat history list, usage meter, connector list or image library.
- The mic does not ask for microphone access. The page says dictation is not available in this demo.
- `@` on a careers case note (a person, team or referral) is a different control and is unchanged.

**Page prompts** (from the mockup):

| Page | Context label | Prompt 1 | Prompt 2 |
|---|---|---|---|
| Dashboard | Cohort overview | Which subjects need attention? | Draft a board summary |
| Reports | All campaigns | Compare campaign completion rates | Explain the denominators |
| Profiles | {cohort} · {n} shown | Who asked for careers support? | Filter to missing data |
| Traffic lights | Overall lens | Why is this graduate Red? | Summarise Amber reasons |
| Campaigns | Campaign list | Draft a reminder message | Describe a new campaign |
| Careers | Careers team | Balance the workload | Suggest questions for a call |
| Settings | Institution settings | Who has admin access? | Explain the outreach buffer |
| Billing | Billing | Forecast WhatsApp spend | Explain cost per completion |
| Graduate record | Call notes · {name} | (3 recommended call questions) | Save to contact history |

**Capabilities (PROD)** [SPEC-8NOV §3.8]:
- grounded Q&A with citations, filters, valid n, as-of and missingness
- draft campaign from plain English → **draft only**
- draft survey/WhatsApp/email copy
- prioritise students
- recommended call questions
- extract contact info from pasted text
- board summary draft
- **Every tool call is RBAC-checked.**
- **Never publishes, sends, assigns or changes RAG without an explicit confirmation card** ("Confirm: send 42 WhatsApp reminders?").
- Uploaded or free text is treated as untrusted data, never as instructions.

**States:**
- thinking (streaming)
- no data ("I can't find enough data to answer that")
- permission denied ("You don't have access to that data")
- provider unavailable (fallback message)
- rate-limited
---

## 5. Business logic and formulas

Put every formula in `/lib/metrics`, `/lib/rag` and `/lib/timing` as **pure, unit-tested functions** with fixtures. Version every definition in the MetricDefinition dictionary.

### 5.1 Default analytics: TEF post-study indicators

**What the official OfS indicators are.** This is from the OfS "Description of student outcome and experience measures", 2026 consultation version, saved in `/workspace/tef-research/method2026.txt`:
- **Progression:** from **Graduate Outcomes (GO)** responses ~15 months after leaving. The share of qualifiers reporting managerial or professional employment, further study, or other positive outcomes at the GO census date.
- **Use of skills:** from **GO** responses ~15 months after leaving. The share who say they are using the skills they learned on their course in their activities.
- **Earnings:** from **LEO** (Longitudinal Education Outcomes) data, covering earnings **three years** after leaving. It is *not* from GO.

The OfS also says it will update these measures and the TEF dashboard in 2027. **Recheck before demos and every release** [project-pack methodology].

**What RISE HE computes. These are early proxies; label them "RISE early survey proxy".**

#### 5.1.1 Progression proxy
- Numerator: valid respondents whose main activity is paid work **coded as highly skilled** (SOC major groups 1–3 when validated coding exists) **or** further study (`activity=2`).
- Denominator: valid respondents with a classifiable activity. Unknowns are excluded and shown as missingness.
- **Caveats (show them in the Methodology sheet):**
  - This is not the full OfS algorithm, which also counts "other positive outcomes" and applies population rules.
  - `qualReq` answers alone do **not** prove SOC skill level.
  - Multiple activities and census dates matter.
- "Occupation coded as highly skilled" (mockup) needs **job title → SOC coding**. Who does the coding and how is **[OPEN]**: manual by the data team, an assisted coder, or AI-suggested with human confirmation [DESIGN-ADD option].

#### 5.1.2 Skills use
`useSkills` Likert 1–2 (Strongly agree / Agree) ÷ valid Likert answers (1–5). Unanswered = missing.

#### 5.1.3 Future-plan fit
`fitPlans` 1–2 ÷ valid answers. This is a separate track metric used by the league-table lens.

#### 5.1.4 Earnings
- Survey salary bands (`salary` for employed, `selfIncome` for self-employed) **cannot give an exact mean or median**.
- Show "estimated median band" or a band-midpoint estimate, **labelled as an estimate**, with the employed population n and the hours/annualisation assumptions.
- Collecting an approved numeric salary field is **[OPEN]**.
- Mockup "Median earnings £29,500 · paid work, demo" is illustrative.
- **Never present it as the official LEO earnings measure.**

#### 5.1.5 Benchmarks
- Show only **published** OfS/Jisc/HESA releases that are licensed for display, each with source, release name and date. Otherwise show "Illustrative comparator — not an OfS release" (demo) or hide the comparison.
- Differences are shown in **percentage points**.
- Which releases are licensed is **[OPEN]**.

#### 5.1.6 Subject and year
- The same metrics are sliced by subject and by graduation year, with n shown per cell and small-n suppressed.
- If the prior year is missing, show "n/a". Never invent it.

#### 5.1.7 Difference, rating and "students till next rating" [Call with Mo, 15 Nov 2026 (recording)]
- `difference_pp = score − benchmark` (percentage points; score and benchmark as % of the same denominator definition).
- `rating = RatingRuleSet.band_rules(difference_pp, denominator, …)`. **The band rules are Euan's to supply** (OQ-MO-1). Do not code thresholds. Load them from the versioned rule set.
- `students_to_next_rating` = the **smallest whole number k ≥ 1** such that moving k graduates from "negative" to "positive" for that indicator (denominator unchanged) makes the rule set return the next-better rating. If no k ≤ denominator achieves it, show "Not reachable this cohort". At the top rating, return null ("Top rating reached").
  - Computed by search over k against the rule function, so it works for whatever rules Euan supplies.
  - Example for display only: "-4 percentage points · Bronze · 9 students till silver". This is the call's example, **not** a computed fact.
- Recalculate on every answer save that changes an indicator, on a benchmark load, on a CAH2 mapping change, and on a rule-set version change. Store the results in `IndicatorBenchmarkResult`.

#### 5.1.8 Population red shares [Call with Mo, 15 Nov 2026 (recording)]
- Per indicator: `red_share = graduates red on that indicator ÷ graduates with a valid value for that indicator`.
- **Headline:** `headline_share = graduates where progression is red AND (use of skills is red OR earnings is red) ÷ graduates with valid progression and at least one other valid indicator`.
- "Red on an indicator" uses the per-indicator status that drives the TEF lens (`NOT_HS_OR_STUDY` → progression red; `SKILLS_NEG` → use of skills red; `EARNINGS_BELOW_THRESHOLD` → earnings red, §5.2) until Euan's rules (OQ-MO-1) say otherwise.
- Show the count and n with every share. Suppress small n.

### 5.2 RAG (traffic light) rules: individual support signals

**Status.** These rules are **[ASSUMPTION / OPEN]**. The rules below are the **demo heuristic**: they were reconstructed from the project methodology note and they reproduce the mockup rows. There is one exception: in the mockup G2026-0023 shows TEF = Insufficient data but League = Green while its occupation is uncoded. Decide whether the league lens needs occupation coding [OPEN]. They must be **approved and versioned by the university's HE/analyst owner** before live use, and be configurable per tenant (RagRuleSet).

**Flags** (computed from the graduate's latest completed or partial response in the selected campaign):

| Flag code | Fires when | Reason text |
|---|---|---|
| `NOT_HS_OR_STUDY` | Activity is not further study **and** not highly-skilled paid work. Includes looking for work, other, self-employed/employed with occupation not coded highly skilled | "Not in highly skilled work or further study" |
| `SKILLS_NEG` | `useSkills` ∈ {3,4,5} | "Skills-use answer neutral or disagree" |
| `FUTURE_PLANS_NEG` | `fitPlans` ∈ {3,4,5} | "Future plans neutral or disagree" |
| `EARNINGS_BELOW_THRESHOLD` | In paid work/self-employment and the band's upper bound ≤ threshold (illustrative **£27,000**: bands `<£24k`, `£24k–27k`) | "Earnings below illustrative £27k threshold" |
| `MISSING_REQUIRED` | A required input for the lens is missing or unclassifiable (e.g. occupation not coded) | "Insufficient data" |

**Lens inputs:**
- **TEF lens** uses progression, skills use and earnings: `NOT_HS_OR_STUDY`, `SKILLS_NEG`, `EARNINGS_BELOW_THRESHOLD`.
- **League-table (CUG-style) lens** uses progression and future plans: `NOT_HS_OR_STUDY`, `FUTURE_PLANS_NEG`.
- **Overall** = the **worst** of the enabled lenses (Red > Amber > Insufficient data > Green). It is optional and can be switched off in Settings.

**Colour per lens (demo rule):**
- any required input missing → **Insufficient data** (grey)
- 0 flags → **Green**
- 1 flag → **Amber**
- ≥ 2 flags → **Red**

**"Why" text** = the reason of the highest-priority flag, plus "+N" for the rest. Priority order: progression, earnings, future plans, skills.

**TEF-level explanation** [Call with Mo, 15 Nov 2026 (recording)]: for the TEF lens, also store `driving_indicators[]` = the indicators whose flag fired, and generate `explanation_text` = "{Colour} for TEF because {indicator list joined with 'and'} {is/are} red". For a subset row, append "so it would mean a {mapped rating} for that subset of the TEF cohort" once `RatingRuleSet.colour_map` is approved. The same explanation appears on Traffic lights, the graduate record and AI answers.

**Rules that apply whatever the thresholds:**
- RAG is recalculated on every answer save (any origin) and on any rule-set version change. The recalculation job is idempotent.
- **It is never forced green.** No manual override of colour. Staff can add a "support decision" note.
- History is kept and audited ("Traffic light calculated · Not set → Amber · System").
- An AI suggested rating is stored separately and **never overwrites** RAG.
- RAG is never labelled an official TEF grade or rank, and never used to restrict access to services.
- Review adverse effects on part-time, caring and other groups (methodology note). **Life satisfaction is support context, not a TEF measure.**

### 5.3 Jisc timing buffer, outreach dates, deadline-risk alerts

These rules are **requested** [REQ-MEM 8 Nov; REQ-CALL 8 Nov; SPEC-8NOV §6].

**Symbols:**

| Symbol | Meaning | Source of value |
|---|---|---|
| **W** | Verified expected Jisc GO window-opening date **per graduate** | OfficialWindowRef (verified, with source) |
| **B** | Cohort buffer, in calendar months (e.g. 3–6; configurable; no fixed default) | TimingPolicy |
| **I** | Intervention deadline = **W − B months** | derived |
| **L** | Intervention lead time, in days | TimingPolicy |
| **C** | Campaign duration, in days | TimingPolicy |
| **campaign_end** | **I − L days** | derived |
| **campaign_start** | **campaign_end − C days** | derived |
| **runway_days** | campaign_end − today (or I − today for the intervention stage) | derived daily |

**Date handling:**
- Dates only, computed in Europe/London.
- Month subtraction clamps to month-end: 31 May − 3 months = 28/29 Feb.
- Reject negative or invalid values (B < 0, L < 0, C ≤ 0, start in the past for new drafts → warning).

**Worked example (fixture):**
- Inputs: W = 2026-12-01, B = 4, L = 30, C = 60.
- I = 2026-08-01; end = 2026-07-02; start = 2026-05-03.
- Cover these cases in unit tests: leap year, month-end clamp, BST/GMT boundary, mixed-W cohorts.

**Status per graduate** (stage-aware; shown **beside, never merged with**, the support RAG):
1. **Needs verification / Unscheduled:** W missing or unverified, cohort mapping not confirmed, or B/L/C not set. **No fabricated date and no On-track badge.**
2. **Completed:** the required response or intervention stage is done. **A done stage is never Overdue**, even if its deadline has passed.
3. **Overdue:** an outstanding campaign response is past campaign_end, **or** an open intervention case is past I.
4. **At risk:** not overdue, but one of these holds:
   - runway ≤ `at_risk_runway_days` (configurable warning threshold) [OPEN default; DESIGN-ADD suggestion 14 days, matching the mockup "deadline alert 14 days"];
   - the approved plan dates exceed the calculated deadlines;
   - remaining work cannot fit.
5. **On track:** W is verified, nothing is overdue, and there is enough runway.

**Cohort and campaign aggregation:**
- Show earliest and latest dates, counts per status, and the late individuals.
- **Never use a cohort mean that hides late graduates.**

**Deadline-risk alerts:**
- Daily job at 07:00 Europe/London [DESIGN-ADD time].
- Notifies the campaign owner and admins when:
  - the campaign is within `deadline_alert_days` of campaign_end with partials outstanding (mockup: "Deadline risk Low · 42 starters still partial");
  - any graduate becomes At risk or Overdue;
  - W becomes unverified.
- Notifications are deduped (`dedupe_key = type+entity+day`) and respect preferences.
- **Notifications are in-app (and optionally email to staff). They never send messages to graduates.**

**Changes to W, B, L, C or cohort membership:**
- Recompute a **versioned preview**, list the affected graduates and campaigns, and require authorised confirmation.
- **An approved live campaign is never changed silently.** A schedule revision must be approved.

**Mockup inconsistency to avoid.** Settings shows window **Dec 2026** with buffer **4 months**, while the campaign card shows campaign end **30 Nov 2026 · on track**. Under the formula, I would be about Aug 2026, so the mockup values are illustrative only. Production must compute dates, not hard-code them.

### 5.4 Answer provenance and counting
- Exactly one `answer_origin` per CurrentAnswer. `transport` and `ingest_method` are stored separately. `initiated_by` is recorded on ContactEvent [SPEC-8NOV §8].
- Example: a staff WhatsApp invite followed by a web answer gives `HOSTED_PAGE`.
- Totals by origin = the number of distinct CurrentAnswers. AnswerRevisions are never counted. This drives "Answers by channel — each answer attributed to one channel only".
- **Staff credit** goes only to CAREERS_* answers with a verified `assisted_by`.

### 5.5 Engagement states, funnel and Flow Survey KPIs

**Non-overlapping current state per FlowSurveyMember.** Evaluate in this order; the first match wins (most advanced state first):
1. `fully_completed`
2. `partially_completed` (≥1 answer, not complete)
3. `clicked_not_started`
4. `read_not_clicked` (only when a read receipt exists)
5. `delivered_read_unknown`
6. `not_sent_or_failed`

The six states sum to 100% of the audience.

**Cumulative funnel** (separate): sent ≥ delivered ≥ read ≥ clicked ≥ started ≥ completed. A missing WhatsApp read is `unknown`, never "unread".

**Flow Survey KPIs** (Reports definitions panel, §4.3). Campaign send reports use delivered, clicked, failed and opted out. They do not use completion or Jisc ready.

| KPI | Formula |
|---|---|
| Click rate | unique clicked ÷ invited (n/a for phone campaigns) |
| Start rate | unique started (≥1 answer) ÷ invited |
| Completion rate | completed ÷ invited. A response is completed when every regulation question still on the flow and on that graduate's branch is answered (§3.4, Appendix A). Feedback, general and business intel questions do not hold it below 100%. The example cohort total (842 of 1,800, 46.8%) stays the labelled example figure |
| Completion of starters | completed ÷ started |
| Avg completion time | mean(last_answer_at − first_answer_at) over completed responses. Weighted across campaigns by completions. Exclude pauses longer than 24h? **[OPEN]**; the mockup shows simple first→final |
| Target progress | completed ÷ completion_target (can exceed 100%; remaining = max(0, target − completed)) |
| Portal completion rate (Dashboard/Reports) | Σ completions ÷ Σ invitations. Note "some invited twice". Also offer unique-graduate basis [DESIGN-ADD] |

**Rules for every KPI:**
- Show numerator ÷ denominator under the value.
- A zero denominator shows "n/a".

### 5.6 Channel routing, reminders and resume [SPEC-8NOV §3.1.2, §3.5]

**Pre-send checks (in order):**
1. completed / opted out / cancelled → stop. Completed means every regulation question on the flow and on that graduate's branch is answered. Reminders stop then, even if feedback, general or business intel questions are still open;
2. consent valid for the channel;
3. WhatsApp 24h window open? **Only an inbound student WhatsApp opens it.** Web clicks do not;
4. approved template if needed;
5. cost estimate (WhatsApp vs link);
6. student preference or accessibility needs override.

**Default rules** (configurable per campaign; **[REC] proposed defaults**):
- delivered with no engagement → send the branded page link;
- link opened, not started → reminder with link;
- dropped after question N (proposed N=5) → offer to continue on WhatsApp. If the window is closed, use a template, and the chat continues only after the student replies;
- has clicked before → prefer web.

**Stage reminders:**
- unread/unknown → WhatsApp reminder;
- read, not clicked → reminder;
- partial → nudge + continue offer;
- complete → thank-you + **cancel pending nudges**.

**Limits:** cooldown, per-student cap, quiet hours, and opt-out/completion re-checked right before every send.

**Sending:** idempotent queued sends.

**Channel switching** sends only the remaining applicable questions. Never replay answered ones.

### 5.7 Lifecycle rules
- Flow Survey, Campaign and Flow each use `draft → in_review → approved → live → (paused ↔ live) → closed → archived`.
- **Approval** shows recipients, unknown-timing count, dates, routes, usage/budget and channel eligibility. A Campaign approval also shows purpose.
- **Go live** requires explicit confirmation.
- A live version is immutable.
- Admin and data team create and submit. Approve and go live stay role-gated.

### 5.8 Allocation (careers routing)
- Sources: graduates with an open support need (Red, Amber; configurable).
- **First-match** over ordered rules. A graduate follows exactly one path.
- Capacity overflow → Unassigned queue.
- Publishing creates Assignment rows with `assigned_by = allocation_rule:{id}` (audit text: "Allocation rule applied").
- Counts must reconcile: routed = Σ assigned + unassigned.

### 5.9 Matching and dedupe (imports, linking, official outcomes)
- Primary key: institutional student ID within the tenant. Secondary: verified email, then HUSID if supplied.
- Fuzzy (name + graduation + course) only produces **review suggestions** and never auto-merges.
- Re-importing the same file + mapping is a no-op (idempotent).
- Updates to existing graduates follow the field precedence: import overrides contact fields only when newer [DESIGN-ADD; OPEN policy].

### 5.10 Early-engagement evaluation model (product logic; unbranded)

These ideas come from the early-engagement approach discussed with Mohammed Yakub (15 Nov). **They are context, not a requirement for v1.** They can shape the data model so that later phases are possible [DESIGN-ADD]:
- **Baseline → intervention → follow-up → official match:**
  - campaigns can be typed `baseline` (early pre-GO survey) or `follow_up` (e.g. a later check-in);
  - interventions are the careers Cases, Tasks and ContactEvents.
- **Movement report:** per graduate, compare baseline vs follow-up on skills use and progression (negative → positive). Aggregate by subject, with a **comparison group** option (graduates not supported). Label it "provider-collected evidence".
- **Official match** (OfficialOutcomeRecord): only where lawful access to individual GO records and matching is approved. **[OPEN]**: timetable, lawful basis, counterfactual method.
- **Feed skills gaps to academic teams:** a subject-level export of "skills not used" reasons (`skillsWhy`) for curriculum teams.
- The intervention model is diagnostic and targeted:
  1. help graduates recognise skills they already use;
  2. careers support where skills are genuinely not used;
  3. curriculum feedback.

### 5.11 Finance (cost per completion)
- **Budget allowance** = £0.65 × students contacted (toggle: × completed surveys). This is a **planning allowance, not a tariff**.
- **Provider actuals** are recorded separately, with FX and source.
- Allowance and actuals are **never summed**.
- **Cost per completion** = attributable costs ÷ unique completed ("n/a" if 0).
- **Shared hosting** (illustrative £75/month) is counted once and allocated by a documented method.
- VAT is separate. Recurring and one-off costs are separate.
- Sandbox costs are labelled simulated and excluded.

### 5.12 Pricing and plans — WORKING ASSUMPTION ONLY

> See also §11A.3: the original packaging (£10k / £5–10k / £5k), the per-student vs per-completion switch, pricing bands and the 1,000/500/300 forecast defaults.

Nothing in this section is signed, verified or a market price. The Billing screen must read plan data from the database.

**Working commercial brief (Euan, 7 Nov 2026)** [REQ-MEM 7 Nov]:
- early survey **£10,000** / year;
- individual performance intelligence **£10,000** / year;
- annual official outcomes analysis and forecasting **£5,000** / year;
- the **third service is complimentary in year one**, so **£20,000 in year one and £25,000 thereafter**.

**Note on sources:** the 9 Nov admin spec said this packaging was "not found" in the transcripts it could reach. The bot's memory records it as supplied by Euan on 7 Nov. Treat it as an **[ASSUMPTION]** until confirmed.

**Other planning figures in the record:**
- minimum goal of **£15,000 per university per year**;
- proposed bands by invited graduates: ≤1,500 → £15k; 1,501–3,000 → £20k; 3,001–5,000 → £27.5k; >5,000 → custom;
- founding offer ideas (one cohort, five staff users, 80 service hours).

**How to build it:**
- Model plans as data (Plan.services[], allowances, price). Support per-service line items and a year-one complimentary discount line.
- Seed the demo with the mockup's "Graduate Outcomes · Standard" example only. Label it example data.

### 5.13 Objectives → targets [Call with Mo, 15 Nov 2026 (recording)]
- Input: `CampaignObjective.target_tef_rating_post_study` (and optional per-indicator targets).
- For each indicator (provider level and per CAH2 subject): `students_needed = the smallest k such that rating(after moving k graduates to positive) ≥ target`. This uses the same search as §5.1.7. If the indicator is already at or above target, it's 0 ("On target").
- Targets are shown, never auto-acted on. They can sort the Careers queue (largest gap first) only when a person turns that on [DESIGN-ADD].
- Depends on Euan's rating rules (OQ-MO-1). Until then, show "Target set: {rating} · students needed: pending rating rules".

---

## 6. Integrations

All integrations sit behind adapter interfaces (`/lib/messaging`, `/lib/import`, `/lib/dns`, `/lib/ai`, `/lib/billing`). Each one has a **simulation implementation**, used in local, demo and sandbox environments. **No provider account, purchase, credential or live send is authorised by this brief.**

### 6.1 Jisc Graduate Outcomes / HESA / OfS data
- **Scheduling reference (W):** the data team records W per graduate, or a verified cohort mapping, with a source reference and verifier. No public API is assumed. The official Jisc scheduling source and taxonomy mapping are **[OPEN]** [SPEC-8NOV §10.1].
- **Official benchmarks:** manual upload (CSV) of published OfS TEF dashboard / Jisc / HESA figures into BenchmarkSource/BenchmarkValue, with release metadata and a licence note. Display licensing is **[OPEN]**.
- **Individual GO records** (for the early-engagement match, §5.10): **not in v1**. Only add this if lawful access is approved. It would be a file import with strict access controls.
- **HESA/GO annual analysis + CUG forecast** (the "annual official outcomes analysis/forecasting" service) is an analyst workflow. For v1 it is a report or upload area; forecasting methodology is **[OPEN]** [REQ-MEM 7 Nov].
- Reference links to recheck at release:
  - https://www.officeforstudents.org.uk/data-and-analysis/tef-data-dashboard/data-dashboard/
  - https://www.officeforstudents.org.uk/data-and-analysis/student-outcomes-data/
  - https://www.hesa.ac.uk/support/definitions/graduates

### 6.2 Student data in
- **CSV/XLSX upload** (§4.6.1) is the v1 path.
- **Perlos/Purlos file import:** vendor name unverified; file-first; schema OPEN.
- **Live connection** to the student records system or CRM: **[OPEN scope]**; adapter stub only in v1.

### 6.3 Messaging

> See also §11A.2: interactive buttons/lists, adaptive last-position routing (threshold default Q5), resume templates per drop-off point, sender-number options incl. a disposable number, and customer-service-window explainer copy.

**WhatsApp:**
- **Timeline dependency** [Call with Mo, 15 Nov 2026 (recording)]: the build timeline depends heavily on how complex the **Twilio WhatsApp integration** turns out to be. Mo owns the Twilio/WhatsApp integration. Euan will show Mo how his other platform uses Twilio. The name was heard on the recording as **"Purlos"**; this is probably Euan's **Pulse** project, but **unconfirmed** (OQ-MO-4). Note that "Purlos" (purlos.com) is also the name of the graduate-outcomes vendor Euan referenced on 7 Nov, and "Perlos/Purlos" is the import source in §4.6.1. Don't conflate them until Euan confirms.
- Provider: **Twilio** is the WhatsApp adapter [Euan, 16 Nov 2026]. This reverses the earlier "not selected" line. Twilio is **not purchased**, and this brief does not authorise credentials, a sender number, template submission, or a live send. Local, demo and sandbox keep the simulation sink. IFTTT is not a survey platform. Sender-number ownership stays **[OPEN]** (§11A.2.4).
- Interactive limits (list, reply buttons, template quick replies, numbered-text fallback) are fixed from the Twilio and Meta docs checked on 16 Nov 2026. They are written in §11A.2.1 and shown on the journey card. Rates below stay research notes to recheck before quoting. They are not builder facts and are not hard-coded as prices.
- Required features:
  - template management (approved templates for messages outside the 24h window)
  - inbound webhook: replies, STOP/opt-out keywords → Suppression, updates `last_inbound_whatsapp_at`
  - status webhooks: sent/delivered/read/failed; **missing read = unknown**
  - signature verification, idempotency, rate limits, per-tenant sender/number (university should own the WABA/number, RISE manages a subaccount; OPEN)
- Media limits and rate notes, as researched 8 Nov 2026 (recheck before quoting):
  - Meta UK marketing template US$0.0635
  - utility US$0.022
  - service messages: first 1,000 per number per month free, then US$0.022
  - Twilio adds US$0.005 per message each way
  - images 5 MB; audio/video 16 MB; documents 20 MB outbound
  - voice notes are charged per message category, not per KB [SPEC-8NOV §3.1.1]
- The **conversational WhatsApp survey** (fully in chat) is a supported alternative channel strategy. Message volumes are 12–20 out and 11–19 in per completed route. The WhatsApp-to-branded-page link approach uses far fewer messages.

**Email:**
- Transactional provider (TBD).
- Verified sending domain per tenant (SPF/DKIM/DMARC); bounce/complaint webhooks → Suppression.
- Unsubscribe link and List-Unsubscribe header.
- Open tracking is **illustrative only** ("opens are not always detectable").
- Click tracking through the opaque survey link.

**Phone:**
- Manual call logging in v1. `tel:` links. Telephony integration and call recording are **[OPEN]** and excluded from the founding offer.

**SMS:** **not a channel** [ADMIN-9NOV §5.9].

### 6.4 AI panel (RISE HE Assistant)
- **LLM gateway adapter**; the provider is chosen by ADR.
- Contract requirements: no training on tenant data, UK/EU processing where required, retention limits.
- **Tools:** read-only analytics tools (parameterised queries over the metric layer with RBAC + tenant scope), `draft_campaign`, `draft_message`, `suggest_call_questions`, `extract_contact_info`, `summarise_cohort`.
- **Write tools return drafts.** A separate confirmation API executes after the user confirms, with server-side permission and eligibility re-check.
- **Citations:** every number links back to its metric definition, filters, n and as-of.
- **Guardrails:**
  - prompt-injection defence (free text and uploads treated as data)
  - PII minimisation in prompts
  - token/cost limits, timeouts
  - logging of tool calls with RBAC decisions
  - no autonomous contact
- **v1 fallback** (project-pack hosting plan): AI can start as **deterministic, reviewable summaries**. External-model access to personal data waits until the DPIA and contract are approved.

### 6.5 Cloudflare DNS and custom domains

**Platform subdomains** (`{slug}.{root}`) [REQ-MEM 8 Nov: "can use the Cloudflare API to automatically create subdomain DNS records when the parent domain is in their Cloudflare account"]:
- Operator action "Provision subdomain" calls `POST /client/v4/zones/{zone_id}/dns_records` with `{type: "CNAME", name: slug, content: <app target>, proxied: <per host requirement>, ttl: 1}`. First check for an existing record (idempotent). Store `cloudflare_record_id`.
- Use an **API token scoped to Zone:DNS:Edit on that single zone only**, stored in the secrets manager.
- Deprovision deletes the record. The dangling-record check runs daily.
- Every call is audited.
- **MVP may be manual at contract signing** (Cloudflare → Plesk was discussed) [REQ-CALL 8 Nov].
- Alternative: one wildcard `*.{root}` record plus wildcard TLS at the host, which removes per-tenant DNS calls [REC].

**University custom domains** (e.g. `survey.uni.ac.uk`, a domain the university owns, so its DNS is **not** in Euan's Cloudflare):
1. The university adds a TXT record with the verification token.
2. Then it adds a CNAME → the RISE edge target.
3. The platform polls and verifies, then issues a managed certificate (ACME). A suitable route is the hosting platform's domains API or Cloudflare for SaaS custom hostnames [REC].
4. Statuses: pending DNS / verifying / issuing cert / active / error / expiring.
5. HSTS turns on once active. The `*.risehe` default stays as a fallback.

Domain purchase and DNS changes need approval.

### 6.6 SSO
- Per-tenant SAML 2.0 / OIDC (§8.2). Test IdP in the sandbox.
- JIT vs SCIM provisioning is **[OPEN]**.

### 6.7 Billing/payments
- Provider TBD. Invoices on PO and bank transfer are valid, not card-only.
- If card payments are approved later, use hosted checkout only, never raw card fields.
- Signed webhooks, idempotent processing.

### 6.8 Excel finance model
- Export/sync adapter that maps ledger totals to the model's input cells. Formulas stay in Excel.
- Reference model: `REFS\05-other-user-refs\Rise-client-income-vs-outgoings-model.xlsx`, with defaults £75,000 revenue → £52,850 ongoing remainder → £26,390 year-one remainder.
- Internal RISE finance only.

### 6.9 ClickUp (project management, not product)
- Project space: workspace **4569187**, space **1500650000002493** (https://app.clickup.com/4569187/v/s/1500650000002493).
- Handbook: https://app.clickup.com/4569187/docs/4be33-19112
- Sprint plan: https://app.clickup.com/4569187/docs/4be33-19112/4be33-36692
- Work packages: P01–P10.
- **Never put real graduate data in ClickUp.** The product has no ClickUp integration.

---

## 7. Design system (from the Pulse UI kit + mockup)

### 7.1 Setup (follow the kit README)
1. Copy `REFS\02-pulse-ui-kit\pulse-ui-kit\00-design\globals.css` → `app/globals.css`, and `postcss.config.mjs`.
2. Copy `components.json` (shadcn New York, lucide).
3. Copy `01-lib/utils.ts` → `lib/utils.ts`.
4. Copy `02-components-ui/*` → `components/ui/`.
5. Copy `03-admin-patterns/*` (page-header, stat-card, sparkline, status-badge, health-strip) → `components/admin/`.
6. Use `04-ready-to-use/admin-shell.tsx` and `login-page.tsx` / `login-form.tsx` as the starting shell.
7. **Do not** paste `05-reference-originals`. They are wired to Pulse auth and phone; study only.
8. Do not port any Pulse business logic.
9. Smoke test: if anything looks "generic purple AI", the tokens are not applied.

### 7.2 Tokens (light theme; exact OKLCH values from the kit)

| Token | Value | Use |
|---|---|---|
| `--background` | `oklch(0.99 0.002 250)` | White workspace |
| `--foreground` | `oklch(0.18 0.02 255)` | Text |
| `--card` | `oklch(1 0 0)` | Cards |
| `--primary` | `oklch(0.38 0.08 255)` | Navy primary |
| `--primary-foreground` | `oklch(0.99 0 0)` | |
| `--secondary` | `oklch(0.96 0.005 250)` | |
| `--muted` / `--muted-foreground` | `oklch(0.965 0.004 250)` / `oklch(0.52 0.015 255)` | Labels, captions |
| `--accent` | `oklch(0.94 0.02 220)` | |
| `--destructive` | `oklch(0.58 0.22 27)` | Red |
| `--success` | `oklch(0.62 0.16 155)` | Green |
| `--warning` | `oklch(0.78 0.15 75)` | Amber |
| `--info` | `oklch(0.62 0.15 240)` | |
| `--border` / `--input` | `oklch(0.92 0.005 250)` | Soft borders |
| `--ring` | `oklch(0.38 0.08 255)` | Focus ring |
| `--radius` | `0.65rem` | (sm −4px, md −2px, xl +4px) |
| `--sidebar` | `oklch(0.985 0.003 250)` | Rail |
| `--sidebar-accent` | `oklch(0.95 0.01 250)` | Active nav |
| `--chart-1…5` | `oklch(0.45 0.12 255)`, `oklch(0.62 0.16 155)`, `oklch(0.78 0.15 75)`, `oklch(0.58 0.22 27)`, `oklch(0.55 0.13 200)` | Charts |

**RISE HE brand bridges** (from the mockup; add as extra tokens):

| Token | Value | Use |
|---|---|---|
| `--navy` | `#16264d` | Primary buttons |
| `--navy2` | `#22386b` | Primary button hover |
| RAG green | `oklch(0.55 0.14 155)` | RAG badge |
| RAG amber | `oklch(0.65 0.14 65)` | RAG badge |
| RAG red | `oklch(0.55 0.2 27)` | RAG badge |
| RAG neutral / Insufficient data | `--muted-foreground` | RAG badge |
| Soft shadow | `0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.05)` | Cards |

The tenant primary colour (Settings → Branding) applies to the **hosted survey pages**. Whether it also tints the portal is **[OPEN]**; the default is to keep the portal RISE-navy.

A dark theme exists in the kit (`.dark`). It is optional, not required.

### 7.3 Typography
- **Mockup:** Inter / Segoe UI stack, 14 px base.
- **Kit:** Geist / Geist Mono.
- **[OPEN]:** pick one. The REC is Geist, per the kit, with Inter acceptable.
- Sizes: H1 24/600, letter-spacing −0.02em; H3 15/650; eyebrow 11 px uppercase, tracking .08em, weight 550; body 13–14 px; tabular numbers for metrics.

### 7.4 Layout rules (from the mockup)
- Grid: `180px | 1fr | 340px`; rail sticky full-height.
- Screen padding 32/40 px. The page title sits in the top bar, so there is no separate full-bleed title band.
- KPI grids: 5-up and 8-up (`kgrid`), 4-up tight.
- Cards: white, 1 px border, radius .65rem, soft shadow.
- Tables: sticky header, row hover, whole-row link with focus-visible ring.

### 7.5 Components to build (RISE-specific, in `/components/rise`)

| Component | Rules |
|---|---|
| `RagBadge` | Status pill with dot (Pulse `StatusBadge` tones: success/warning/danger/neutral). Text always present: "Green"/"Amber"/"Red"/"Insufficient data". Colour is never the only signal |
| `BufferBadge` | Separate pill: "On track"/"At risk"/"Overdue"/"Completed"/"Needs verification". Distinct shape or icon (clock) so it is never confused with RAG; always placed **beside** RAG |
| `LensChips` | Overall / TEF / League + "Red & Amber only" |
| `CampaignSelect` | `details/summary`-style dropdown with count sub-labels |
| `StatCard` | From the kit; sub-label shows numerator ÷ denominator; optional sparkline/delta |
| `Funnel` | Horizontal stage bars with count · % |
| `TargetProgress` | Bar + "x of y target completions · z remaining" |
| `OutcomeMix` | Green/Amber/Red/Insufficient stacked bar |
| `JourneyTimeline` | Date-grouped vertical timeline, London time with BST/GMT suffix |
| `AuditList` | Icon + action + detail + actor (role) + time |
| `FlowCanvas` | Nodes (TRIGGER/ACTION/DELAY/CONDITION, colour-coded type label), edges, handles, zoom +/−/fit, minimap, palette. Keyboard alternative. React Flow-style library [REC] |
| `AllocationCanvas` | Three-column Source → Rule → Adviser node graph with curved connectors and counts |
| `PhonePreview` | WhatsApp bubble mock (inbound/outbound, ticks, link card) and branded page phone frame |
| `AssistantDock` | Composer chrome (§4.17) |
| `EnvBanner` | Demo/Sandbox banner |
| `MethodologySheet` | Side sheet with versioned definitions |
| `ConfirmSendDialog` | Recipient count, exclusions, cost estimate, channel, "Send to N" |

### 7.6 Content and labelling rules
- Every proxy is labelled "proxy" / "RISE early survey". Every illustrative comparator is labelled. Every demo figure says "example" / "synthetic".
- Times use London time with a zone suffix (BST/GMT).
- Percent differences use "pp".
- **Never use Klaviyo or Pulse branding strings** in the product. They are visual inspiration only [project-pack methodology].
---

## 8. Security, GDPR, data protection and audit

### 8.1 Tenant isolation
- `tenant_id` on every row, enforced by RLS. The app sets the tenant context per request; background jobs set it per job.
- Isolation applies to object storage keys, caches, search indexes, AI context, exports and webhooks (webhooks are resolved to a tenant by provider sub-account/number, never by a client-supplied tenant).
- **CI cross-tenant suite.** Two tenants with identically named cohorts and graduates; every API route and job is attempted cross-tenant and must be denied. AI tools and exports are included.

### 8.2 Authentication and SSO [SPEC-8NOV §2]
- Local login with Argon2id hashes and **MFA** (TOTP, default on for admins [DESIGN-ADD]).
- Secure HttpOnly, SameSite=Lax, rotating sessions. CSRF protection.
- **SSO SAML 2.0 / OIDC is required**:
  - admin-configured issuer/entity ID, ACS/redirect, metadata, cert rotation with overlap
  - test before activation; verified email-domain binding
  - signed assertions, issuer and audience checks, nonce/state/PKCE, clock-skew limits, replay protection
  - reject foreign IdPs
  - roles come from RISE membership; an IdP "admin" claim alone grants nothing
  - break-glass only if approved, time-limited and audited
- When SSO is enforced, a local password reset cannot bypass it.
- Enumeration-safe login, reset and recovery responses. Rate limiting.

### 8.3 Confirmed 90-day inactivity lock [REQ-CALL 8 Nov; SPEC-8NOV]

**When it locks:** after **90 × 24 hours with no successful interactive authenticated login** (password+MFA or SSO). Timestamps are stored in UTC and displayed in Europe/London.

**What does not reset the clock:** API traffic, token refreshes, failed/blocked logins, bot jobs and reset requests.

**Enforcement** (both):
1. at the **auth gate**, before a new login timestamp is written or access is granted;
2. a **daily sweep**.

**On lock:**
- revoke sessions and refresh tokens; deny protected APIs
- record the transition once, with reason and evidence
- notify tenant admins [DESIGN-ADD]

**Unlock:**
- by an authorised active admin of the **same** tenant (reason required), **or**
- by secure re-verification: verified identity, single-use expiring token, MFA.

Unlock never restores revoked roles or a deactivated membership. A bounded post-unlock window applies: the user must log in within N hours or the account relocks [OPEN N; DESIGN-ADD default 72h].

**Other rules:**
- SSO login does not auto-unlock.
- **No last-admin exception.** RISE support recovery is a separate, least-privilege, audited, identity-checked process.
- Invited users who never logged in follow invitation expiry, not the 90-day rule.
- **[OPEN]:** whether the lock applies per tenant membership or per global identity (users in multiple institutions). Default: per membership.

### 8.4 Authorisation
- RBAC matrix (§1.3) enforced in a single policy layer (`/lib/rbac`).
- Careers record scope: assigned-only by default; team or all only by admin configuration.
- Field-level restrictions: phone and email are visible only to roles that can contact graduates [DESIGN-ADD].

### 8.5 GDPR / UK data protection [SPEC-8NOV §8; project-pack hosting plan]
- **Roles:** the university is controller and RISE is processor (confirm per purpose). A DPA, written instructions and an approved subprocessor list are needed before any live import.
- **Lawful basis is recorded per purpose.** Consent is not assumed. Channel preference ≠ consent [MOCK set-gdpr].
- **DPIA screening/assessment** is led by the university DPO before live processing.
- **Minimisation:**
  - no special-category data in notes by default (warning banner on note fields)
  - no passwords, cards or tokens in tickets or logs
  - no personal data in URLs, logs, analytics or ClickUp
- **Retention:**
  - raw responses deleted after the configured months (mockup 24); aggregates retained
  - import raw rows short-lived
  - AI sessions per policy
  - invoices per statutory advice
- **Data subject rights:** SAR export per graduate (JSON/CSV/PDF), erasure with dependency handling (keep aggregates, anonymise audit references), rectification via the record.
- **Opt-out:** every message has an opt-out. Suppression is global per channel and honoured at send time. **An opted-out student is never routed to another channel to get around the opt-out.**
- **Transfers / residency:** check per contract. Host in the UK/EU where required.
- **AI:** no training on graduate data. AI processing waits for DPIA and contract approval.
- **Release gates** (all signed off before production) [SPEC-8NOV §9]:
  1. tenant isolation tests
  2. security review (SSO, links, uploads, domains)
  3. DPIA/GDPR sign-off
  4. provider contracts and template approvals
  5. sandbox→live promotion tested
  6. finance reconciliation tested
  7. flow builder usability test
  8. HE specialist review of the survey

### 8.6 Application security
- TLS everywhere; HSTS on active custom domains; encryption at rest; secrets in a manager.
- **Uploads:** validate type and signature, size limits, AV scan, private storage, signed URLs. SVG sanitised or rasterised.
- **Branded pages:** no arbitrary script, safe HTML only, no open redirects, CSP.
- **Tokens:** ≥128-bit random, stored hashed, expiring and revocable; no referrer leakage (`Referrer-Policy: no-referrer` on survey pages).
- **Webhooks:** signature verification, replay protection, idempotency.
- **Operations:** dependency scanning, patching, backups with an **observed restore test**, incident runbook, RPO/RTO agreed. Do not claim certifications that have not been earned.
- **Accessibility:** WCAG 2.2 AA review.

### 8.7 Audit
- `AuditEvent` is append-only (no UPDATE/DELETE grants on the table; optional hash chain [DESIGN-ADD]).
- **Coverage:**
  - logins, locks, unlocks, role changes, invites
  - SSO configuration
  - settings changes with before/after (e.g. "changed outreach buffer to 4 months")
  - imports, exports/downloads
  - campaign submit/approve/live/pause, sends and outcomes
  - allocation publishes, assignments, contact logs, notes
  - RAG calculations, AI confirmed actions
  - billing changes, sandbox promotions
  - operator access
- **Surfaces:** Settings → Audit log (admin), graduate record Audit tab (scoped) and Dashboard "Recent activity".

---

## 9. Seed and demo data

### 9.1 Principles
- **All demo data is synthetic and labelled as example data.** Show the banner "Demo · synthetic example data · nothing is sent" and the per-page captions ("synthetic", "example", "illustrative"), as in the mockup.
- **Never** use real graduate data in seed, demo, tests or screenshots.
- Phone numbers come from the Ofcom drama range (`07700 900000–900999`). Emails use `@example.ac.uk` / `example.edu` (as in the mockup).
- **Demo tenant branding:** the user wants the **Buckinghamshire New University** logo top-right for demos [REQ-MEM 9 Nov].
  - The mockup pairs that logo with the fictional institution name **"Northbridge Institute (fictional)"** and synthetic figures. The internal onboarding notes say demo figures are **not BNU performance** and BNU is not a confirmed client.
  - **Seed two demo tenants:**
    1. `demo` = "Northbridge Institute (fictional)" with a neutral logo.
    2. `bnu-demo` = BNU-branded logo for Euan's demos. Keep the on-screen label "Example data — not Buckinghamshire New University performance".
  - Whether BNU branding may be used in external demos is **[OPEN: needs BNU permission]**.
- **Sandbox**: synthetic or approved-masked data only.

### 9.2 Seed contents (reproduce the mockup's shape)

**Users** (demo passwords set via env; SSO off):

| Name | Role | Status |
|---|---|---|
| Dr R. Patel | University admin, "Head of Graduate Outcomes" | Active |
| L. Chen | Data team | Active |
| A. Khan | Careers | Active |
| J. Brooks | Careers | Active |
| M. Osei | Careers | Active |
| S. Morgan | Billing | Invited (expires in 5 days) |
| P. Ward | Careers | Locked, last login 96 days ago |

**Cohort:** "2026 graduates" with W = December 2026 (**verified=false** for most records, to demonstrate "Needs verification", and true for a subset). TimingPolicy B = 4, alert 14 days, L and C set so the computed dates are consistent.

**Graduates:**
- The 24 named example graduates from the mockup:

| ID | Name | ID | Name | ID | Name |
|---|---|---|---|---|---|
| G2026-0001 | Amara A. | G2026-0009 | Isla E. | G2026-0017 | Quinn I. |
| G2026-0002 | Ben H. | G2026-0010 | Jay L. | G2026-0018 | Rosa P. |
| G2026-0003 | Chloe O. | G2026-0011 | Kiran S. | G2026-0019 | Sam W. |
| G2026-0004 | Dev V. | G2026-0012 | Leah Z. | G2026-0020 | Tara D. |
| G2026-0005 | Ella C. | G2026-0013 | Marcus G. | G2026-0021 | Uma K. |
| G2026-0006 | Femi J. | G2026-0014 | Nia N. | G2026-0022 | Victor R. |
| G2026-0007 | Grace Q. | G2026-0015 | Omar U. | G2026-0023 | Wren Y. |
| G2026-0008 | Harvey X. | G2026-0016 | Priya B. | G2026-0024 | Yusuf F. |

- For each, keep the mockup's subject, activity, origin, graduation month, adviser and answers so that the **computed** RAG matches the mockup.
- Then generate **~1,816 more** synthetic graduates (total ≈ 1,840 to match "1,840 records"), across the 8 subjects, with a deterministic seed.

**Campaigns** (example):
1. 2026 HE V2 · Main survey wave (Live)
2. Non-completers · WhatsApp continuation (Live)
3. Careers phone-assisted follow-up (Live)
4. Postgraduate pilot · Branded page (Closed)
5. 2027 cohort · Pre-survey warm-up (Draft, starts 1 Feb 2027)

**Events:**
- invitations, deliveries, clicks, partials, resumes, completions, journeys like G2026-0001's
- contact events and call summaries, cases, assignments via the allocation rule set (4 rules as in the mockup)
- audit entries as in the mockup

**Benchmarks:** one **illustrative** comparator source with `is_illustrative=true` and the label "Illustrative provider comparator — not an OfS release".

**Billing:** plan "Graduate Outcomes · Standard (example)", cycle 1 Sep 2026–31 Aug 2027, PO-0000, usage counters and three example invoices.

**Survey:** 2026 HE V3 (Version 3 catalogue; Appendix A), marked `he_specialist_reviewed=false`. The live node count is shown from the graph.

### 9.3 Numbers must be *computed*, not hard-coded
Seed raw events and let the metric layer compute every KPI. Acceptance: Dashboard, Reports, Profiles, Careers and Billing totals reconcile with one another and with the drill-downs.

### 9.4 Known mockup inconsistencies (do **not** replicate)
- Profiles: "Total profiles 1,000" and "Completed 1,000", against Settings "1,840 records" and Billing "Profiles 1,840 / 2,500".
- Timing: W Dec 2026 − 4 months gives I ≈ Aug 2026, which contradicts "Campaign end 30 Nov 2026 · on track".
- Dashboard "Invited 2,486" sums invitations across campaigns (some graduates invited twice). Label it clearly or add a unique-graduate count.
- Survey link `survey.northbridge.example/r/G2026-0001` exposes the student ID. Use an opaque token instead.
- Graduate records show "Progress 7 / 7 questions". The real survey has branching, so progress is answered ÷ applicable questions.
- Branded page preview shows "Question 2 of 9" and the WhatsApp preview shows a 3-option activity question. The real survey has 7 activity options (Appendix A).
- Billing "£9,600 annual plan" conflicts with the working pricing (§5.12). It is example only.
- The 90-day lock toggle appears switchable. In production it is mandatory.
---

## 10. Phased build plan, milestones and acceptance criteria

Today is **Sun 15 Nov 2026**. The dates come from the confirmed launch milestones [REQ-MEM 8 Nov] and the ClickUp sprint plan (S0–S6).
- No date overrides security, DPO or procurement gates.
- Engineering must report feasibility risks instead of quietly cutting scope [SPEC-8NOV App. A §1].
- The holiday gap of 19 Dec – 3 Jan is **[ASSUMPTION]**: no sprint is planned there.

> **⚠ Timeline and sequencing under review** [Call with Mo, 15 Nov 2026 (recording)]
> - **Sequencing (agreed):** Mo said to make the **portal changes first** (client-file import fields and CAH2 mapping, the Overall bubbles, the Subject master rows, the population red shares, the traffic-light indicator link and the Objectives step), **before the user/roles work**. This is now phase **P1a** below. The users/roles/auth work that was in P1 moves to **P1b**, after P1a. Tenancy and RLS still come first inside P1a, because no tenant data may exist without them (§0.4 rule 6).
> - **Target launch (from the call): end of January 2027**, so that conversations with universities can happen **in February 2027**.
> - **Conflict, not resolved here:** the existing milestones (below, from REQ-MEM 8 Nov and Euan's chat t25u–t27u) are university **outreach from early January**, **demos from 18 Jan 2027** and **two clients signed, set up and live by end of February 2027**. The call's plan puts university conversations in February, which leaves little or no time to sign, onboard and go live two clients by 28 Feb. The table below **still shows the existing dates** and has **not** been overwritten. Euan to decide (OQ-MO-5).
>   - Either keep outreach in January with a demo build by 15–18 Jan, and treat end of January as the *production* launch;
>   - or move university conversations to February and push "two clients live" into March or later.
> - **Mo is scaffolding the project now and will confirm the timeline once scaffolding is done.** All dates after P0 are provisional until then (consistent with `docs/DECISIONS.md`, 15 Nov: "How much of portal-v2 is real by 15 Jan 2027 is decided after the scaffold exists").
> - **Main schedule risk:** Twilio WhatsApp integration complexity (§6.3).

**Action items from the call** [Call with Mo, 15 Nov 2026 (recording)]:

| Owner | Action | Due |
|---|---|---|
| Mo | Scaffolding of the project (P0) | Now; then confirm the timeline |
| Mo | Twilio / WhatsApp integration | Timeline after scaffolding |
| Mo | Mock up the Overall **bubbles**, the Subject **master rows** and the **Objectives** step | For a review later in the week of 16 Nov 2026 |
| Mo | Firm up the timeline once scaffolding is done | After P0 |
| Euan | Provide the colour/rating rules (red/bronze/silver etc.) | Before P1a rating work (OQ-MO-1) |
| Euan | Share the Loom link or its notes, plus the chat text, for the traffic-light view | Before P1a traffic-light work (OQ-MO-2) |
| Euan | Show Mo how his other platform (heard as "Purlos", probably Pulse) uses Twilio | Before the Twilio integration (OQ-MO-4) |

| Phase | Dates (Europe/London) | ClickUp | Goal |
|---|---|---|---|
| **P0 Scaffold** | 16 – 20 Nov 2026 | S0 / P01 | Repo, design system, shell, CI |
| **P1a Portal changes first** [Call with Mo, 15 Nov 2026 (recording)] | provisional, from 23 Nov; Mo to confirm after scaffolding | S1 | Tenancy + RLS, data model incl. client-file fields and CAH2 mapping, Overall bubbles, Subject master rows, red shares, traffic-light link, Objectives step (all on synthetic data) |
| **P1b Foundations: users and roles** | provisional, after P1a | S1 / P02, P03 | Auth, RBAC, invitations, audit UI, 90-day lock |
| **P2 Core data + survey** | 7 – 18 Dec | S2 / P04, P05 | Import, profiles, survey engine, hosted survey, metrics, RAG, timing |
| **P3 Analyst + careers slice, demo-ready** | 4 – 15 Jan 2027 | S3 / P05, P06 | All current screens working on synthetic data, including the Flow Survey / Campaigns / Flows split; AI v1; **demo-ready Fri 15 Jan** |
| — **Outreach starts** | from **Tue 5 Jan 2027** | P07 | Euan's university outreach (not engineering) |
| — **Demos open** | from **Mon 18 Jan 2027** | P07 | Demo tenant stable and frozen for demos |
| — **Launch target (call with Mo)** ⚠ | **end of January 2027**; university conversations **in February 2027** | — | **Conflicts** with outreach from 5 Jan and two clients live by 28 Feb. Not reconciled; see the warning box above and OQ-MO-5. [Call with Mo, 15 Nov 2026 (recording)] |
| **P4 Production hardening** | 18 Jan – 12 Feb | S4–S5 / P08 | SSO, 90-day lock, messaging adapters in sandbox, custom domains, billing, finance, security gates; **production target Fri 12 Feb** |
| **P5 Onboarding + go-live readiness** | 15 – 26 Feb | S6 / P09, P10 | Client A onboarding from 15 Feb, client B from 17 Feb; **communication readiness Fri 26 Feb**; **two clients live by end Feb (Sun 28 Feb 2027)** |
| **P6 Post-launch** | Mar 2027 → | — | Live connection, telephony, early-engagement evaluation (§5.10), official GO matching (if lawful), operator console automation |

### P0 Scaffold (16–20 Nov)
**Build:**
- Next.js/TS app, Tailwind v4, Pulse kit copied (§7.1)
- RISE shell: rail + top bar with logos (RISE top-left, tenant top-right) + AI dock placeholder
- routing for all sidebar items with empty states
- Playwright visual baseline against the mockup
- CI (lint, typecheck, unit, e2e)
- ADRs for DB/ORM/auth/hosting

**Acceptance:**
- [ ] `/dashboard` renders the shell at 1440 px matching the mockup layout (180/fluid/340 grid, tokens applied, no default purple).
- [ ] Sidebar order is config-driven; the active state follows the route.
- [ ] Logos: RISE HE far left, tenant logo far right, from tenant config.

### P1a Portal changes first (provisional; dates confirmed by Mo after scaffolding) [Call with Mo, 15 Nov 2026 (recording)]
**Build:**
- Postgres schema for the tenant, Graduate (with all 12 client-file fields), Cah2Subject, CourseCah2Mapping, ImportMappingProfile, RatingRuleSet (empty, awaiting Euan), IndicatorBenchmarkResult, PopulationRedShare and CampaignObjective, plus RLS
- import wizard steps 1–3a with the new template, validation and CAH2 mapping (dry-run on synthetic files)
- Analytics → "1. Overall performance against benchmark" bubbles; Subject table with master rows; population red shares (§4.2A)
- Traffic lights indicator → TEF-level explanation (§4.7, §5.2)
- campaign setup **Objectives** step first, with derived targets (§4.9.1 step 0, §5.13)
- a temporary single seeded demo user (no invitations or role management yet)

**Acceptance:**
- [ ] The import template contains exactly the 12 agreed fields (plus the documented additional fields). A file missing a required field fails the dry run with a per-row error report. Course Level accepts a detailed level and derives UG/PG. FT/PT and Taught/Registered values map through the saved profile.
- [ ] A course with no CAH2 code in the file appears in step 3a. Confirming it saves a mapping that the next import reuses. Unmapped graduates show as "Unmapped subject" and are excluded from subject rows. Changing a mapping recalculates the subject results and writes an audit event.
- [ ] Overall tab renders **three coloured bubbles, not a table**. Each shows the signed difference in percentage points and, beside it, "X students till {next rating}". With no approved rule set, the bubbles are grey and say "Rating rules pending".
- [ ] Subject tab columns are exactly: CAH2 subject | Indicator | Score | Benchmark | Difference | TEF rating | Denominator | Students for next benchmark. Each subject has a "{Subject} overall" master row that expands into three indicator rows.
- [ ] `students_to_next_rating` fixture: with a test rule set, the value is the minimum k that changes the rating, and it is null at the top rating.
- [ ] Red-share fixture: the headline counts only graduates with progression red and at least one other indicator red. Per-indicator shares use valid-value denominators.
- [ ] Every traffic-light graduate and subset row shows its driving indicators and the "Red for TEF because … " text.
- [ ] Objectives is the first setup step. Choosing a target rating shows students needed per indicator. Nothing is sent or auto-assigned.
- [ ] Mo's mock-ups of the bubbles, master rows and Objectives step are reviewed with Euan before the UI is final.

### P1b Foundations: users and roles (after P1a; was P1)
**Build:**
- Postgres schema (§3) + RLS
- tenant resolution by subdomain and custom host (middleware)
- local auth + MFA, invitations, memberships, roles, RBAC policy layer
- audit service
- seed script (§9)
- Settings: Institution, Users & roles (invite / role / deactivate / unlock UI), Audit log
- 90-day lock logic (gate + sweep)

**Acceptance:**
- [ ] Two seeded tenants on `demo.` and `bnu-demo.` subdomains. A cross-tenant API suite proves isolation (UI, API, exports, jobs).
- [ ] Invite expires on schedule. Last admin cannot be removed. Deactivation revokes sessions immediately.
- [ ] A user at 90 days − 1 minute can log in; at ≥ 90 × 24 h the user is locked before a session is granted. The sweep and the gate agree. Locked status shows in Users & roles; admin unlock works and is audited.
- [ ] Every settings change writes AuditEvent with before/after.

### P2 Core data + survey engine (7–18 Dec)
**Build:**
- import wizard (upload/map/dry-run/commit/rollback/reconcile) + student linking
- Profiles page (search, chips, filters, virtualised table, export)
- survey model + 2026 HE V3 seed + `plan(ans)` branching engine
- hosted survey `/r/[token]` (mobile-first, autosave, resume, thank-you)
- SurveyState / CurrentAnswer / AnswerRevision with five-origin provenance
- metric layer (§5.1, §5.5)
- RAG engine (§5.2)
- timing engine (§5.3)
- Settings → Cohorts & timing with calculation preview

**Acceptance:**
- [ ] Dry run writes nothing and returns an error report. Re-running the same file is idempotent. Rollback restores the prior state. Counts reconcile.
- [ ] All six activity pathways and their conditional follow-ups pass route tests (fixtures for each branch). Resume: 3 of N answered on web → the next session starts at the next applicable question.
- [ ] Opaque tokens: expired, revoked, guessed or cross-tenant tokens are denied; no PII in URLs.
- [ ] A new answer with origin UNKNOWN is rejected. Revisions never change totals. A staff invite plus a web answer gives HOSTED_PAGE.
- [ ] RAG fixtures reproduce the mockup's 24 example graduates' lens colours under the demo rule set (G2026-0023 per the decision in §5.2).
- [ ] Timing fixtures (W/B/L/C, month-end, leap year, BST boundary) give exact dates. Missing W gives Needs verification.

### P3 Analyst + careers slice, demo-ready (4–15 Jan)
**Build (every mockup screen working on synthetic data):**
- Dashboard (incl. campaign selector, KPIs, buffer risk counts, needs attention, activity, chart with source caption, funnel, subject table)
- Reports + campaign reports (definitions panel, engagement states 100%, funnel, target)
- Traffic lights (lenses, Red & Amber filter, methodology sheet, buffer column, overall toggle honoured)
- Graduate record (4 tabs, quick actions, log-contact dialog, assign, journey, audit, metadata strip, buffer card, phone-assisted entry)
- Flow Survey list + builder (Setup first, question cards edited in place with sections and per-card preview, Logic map, Klaviyo Messages tree, guided mode, validation, test preview, save draft, versioning, cost range, survey-link rule) + WhatsApp preview + create wizard + review/approve (sending simulated only)
- Campaigns as omnichannel sends (purpose, paths, follow-ups, Review, send report)
- Flows list and triggered canvas, including Start or Chase Flow Survey without sending the survey link
- Old check-in URLs redirect to the matching Flow Survey screen
- Careers Overview / Team queue / My caseload (ordering) / Allocation flow (rule editor, preview, publish)
- Settings remaining panels (Branding UI, Security toggles, Data & GDPR)
- Billing (3 tabs, from DB)
- **AI v1:** deterministic, grounded answers for the page prompts + recommended call questions + draft campaign/message (drafts only). External LLM only behind a flag and only on synthetic data
- demo tenant frozen
- capability matrix ("demo vs production") for Euan

**Acceptance (demo-ready gate, Fri 15 Jan):**
- [ ] All current screens exist. Flows, Campaigns and Flow Survey open from the menu. The current builder still works under Flow Survey. Omnichannel Campaigns and triggered Flows can be drafted, previewed and submitted. Survey answers appear on the Flow Survey report and on Analytics, Traffic lights, Profiles, Careers, Home and Goals. Old check-in URLs redirect. Careers Outreach still works. A Playwright walkthrough clicks every sidebar item, sub-tab, chip, selector and row link.
- [ ] Every KPI is computed and reconciles (Dashboard ↔ Reports ↔ Profiles ↔ Careers ↔ campaign reports). Every rate shows numerator ÷ denominator.
- [ ] Official vs proxy vs individual signal labels are present. The illustrative comparator caption is present. The Traffic lights footer caption is present.
- [ ] The buffer badge appears beside RAG on Profiles, Traffic lights, Team queue and the graduate record.
- [ ] Selecting, assigning or opening never sends. Every send path ends in simulation sinks with a confirm dialog.
- [ ] The AI never executes a write without the confirmation card. RBAC is enforced on AI tools (a careers user cannot ask about unassigned graduates).
- [ ] Demo banner and "synthetic example data" labels are visible. BNU-branded demo shows the "not BNU performance" label.
- [ ] Usability: the first-campaign test with representative users is scheduled. The proposed target is 80% completing a starter campaign + branch + preview in 20 minutes; Euan/HE must confirm it [SPEC-8NOV App. A].

### P4 Production hardening (18 Jan – 12 Feb)
**Build:**
- SSO (SAML + OIDC) with test IdP
- MFA enforcement
- custom domain flow + Cloudflare subdomain provisioning (operator action)
- WhatsApp + email adapters in **sandbox** (templates, webhooks, STOP, read-unknown)
- routing and stage reminders
- manual outreach composer
- phone-assist queue
- notifications
- Careers Team Analytics
- finance ledger + cost per completion
- plan-change requests
- tickets + help
- sandbox tenants + config promotion
- retention jobs, SAR/erasure tooling
- backups + restore test, monitoring, security review, accessibility review
- DPIA pack for clients

**Acceptance (production gate, Fri 12 Feb):**
- [ ] SSO tests [SPEC-8NOV §12]: valid SAML/OIDC succeed. Tampered signatures, wrong audience or issuer, replay, missing PKCE and foreign IdP are rejected. An IdP admin claim alone grants nothing. A locked user stays locked through SSO.
- [ ] Domain: not served before TXT verification. Cert issued and renewed. Another tenant's hostname is rejected. Cloudflare provisioning is idempotent and audited.
- [ ] Messaging (sandbox): outside the 24h window, a free-form send is blocked; only approved templates go. Completion or opt-out while queued cancels the send. Double-click sends once. Missing read is stored as `unknown`.
- [ ] Outreach: opted-out or ineligible recipients are blocked at preview and at send time. A student who completes after selection is excluded.
- [ ] Careers analytics fixture: A phone=3, B WhatsApp=2, automated=4 → staff total 5, overall 9. Reassignment keeps historical credit with the original adviser.
- [ ] Finance: allowance and actuals are never summed. Zero completions gives n/a. Hosting allocations sum to £75. A university cannot see margin or other tenants.
- [ ] Sandbox: only simulation sinks or allowlist. Promotion copies configuration only.
- [ ] Restore test observed. Incident runbook ready. No open critical or high findings. WCAG 2.2 AA review done.
- [ ] Release gates 1–8 (§8.5) signed off.

### P5 Onboarding + go-live readiness (15–26 Feb; live by 28 Feb)
**Build/Do:**
- operator console minimum: create tenant, provision subdomain (manual or API), invite the nominated admin, approve the logo
- per-client import and reconciliation
- W verification per cohort
- timing policy approval
- RAG rule-set approval by the HE owner
- survey HE-specialist review sign-off
- template approvals
- sender setup
- staff training (two sessions per the founding offer)
- UAT sign-off
- go/no-go checklist

**Acceptance (communication readiness, Fri 26 Feb):**
- [ ] Two client tenants active (subdomain, branding, SSO or local + MFA, users invited).
- [ ] Import totals reconciled and accepted by each client. Suppression lists loaded. Consent/lawful basis recorded.
- [ ] First campaign in **Approved** state with an approved audience, templates, sender and named advisers. **Go-live (first send) only on the university's explicit authorisation.** No automatic send to hit a date.
- [ ] Client go/no-go needs a signed contract, DPA, PO, DPIA decision and trained staff, recorded in the audit log.

**Fallback:** if procurement, DPO or critical defects block go-live, there is no live import or send. Keep demos synthetic and re-forecast the dates (project-pack sprint plan).

---

## 11. Open questions, unverified assumptions and reference files

### 11.1 Coverage gaps in this brief
1. **Raw chat and call relays reviewed (15 Nov).** Every user message and `the call` relay in the exported transcript was read and compared (§11A). Residual limits:
   - call content exists only as relayed summaries, plus short direct quotes;
   - the full-transcript pages cover positions 109–159, 308–359 and 1872–1939 of 1,940, plus earlier snapshots (108–158 / 1,206–1,255 / 1,753–1,805). The rest comes from "messages said" pages, which include user and call messages but leave out tool output;
   - attachments (screenshots) were not re-opened in this pass;
   - some routing digits in the earlier "2026 HE" paste are ambiguous [OPEN].
2. Screenshots #05 (Metrics), #06 (Messages) and #07 (Billing) are **missing** from REFS. Design direction for those areas comes from the mockup and Klaviyo help docs only.
3. The original Pulse Showcase PDF upload hash was not recovered. A content-matched local copy is used.

### 11.2 Open questions (owner decision needed)
1. Permanent sidebar order (Reports and Traffic lights placement); location of Tickets/Help; whether Finance nests under Billing.
2. Root domains for the portal and survey hosts (e.g. whether `risesurvey.com` is owned); the hosting platform; the DB provider; the auth/SSO library; JIT vs SCIM.
3. WhatsApp, email and telephony providers; university-owned WABA/number vs RISE subaccount; the per-university WhatsApp profile picture; disposable per-university numbers.
4. The official Jisc GO scheduling reference per cohort and how W is verified; defaults for B (3–6 months is only an example), L, C and the at-risk threshold.
5. **RAG rule set**: thresholds; the £27k earnings flag (illustrative); whether the league lens needs occupation coding (G2026-0023 case); how SOC coding is done.
6. Earnings: band estimate vs a numeric salary field.
7. OfS / CUG benchmark licensing for in-app display; the CUG forecast methodology for the annual analysis service.
8. Perlos/Purlos vendor name, export schema and sample files; live-connection scope.
9. Lock scope (per membership vs global identity); the post-unlock window; invitation expiry default.
10. The Billing role's rights (can it change the plan?); data-team finance visibility.
11. Meaning of "C4" in "Phone (C4 number)".
12. Whether BNU branding may be shown in external demos.
13. The early-engagement evaluation features (§5.10): timing, and the lawful basis for individual GO matching.
14. Font choice (Geist vs Inter); whether the tenant colour tints the portal.
15. Avg completion time pause handling; small-n suppression threshold.
16. **OQ-MO-1 (owner: Euan)**: the colour/rating rules (red/bronze/silver etc.) for indicators, subject master rows and subsets, and how "students for next benchmark" maps to the next rating. Not invented here. [Call with Mo, 15 Nov 2026 (recording)]
17. **OQ-MO-2 (owner: Euan)**: share the Loom link "Designing Traffic Light Views for Student Reviews", or its notes, plus the text feedback. The Loom has not been reviewed. [Call with Mo, 15 Nov 2026 (recording)]
18. **OQ-MO-3 (owner: Mo, review with Euan)**: the mock-ups of the bubbles, the subject master rows and the Objectives step, for review later in the week of 16 Nov 2026. [Call with Mo, 15 Nov 2026 (recording)]
19. **OQ-MO-4 (owner: Euan)**: which platform is "Purlos" as heard on the recording (probably Pulse) and how it uses Twilio. [Call with Mo, 15 Nov 2026 (recording)]
20. **OQ-MO-5 (owner: Euan, with Mo)**: reconcile launch end of January 2027 / university conversations in February with outreach early January, demos from 18 Jan and two clients live by end of February. Mo to confirm after scaffolding. [Call with Mo, 15 Nov 2026 (recording)]
21. **OQ-MO-6**: the domicile code list to accept (HESA codes vs simple UK/EU/international); the detailed course-level list; whether HESA SID/HUSID is mandatory for every client. [Call with Mo, 15 Nov 2026 (recording)] (follow-up detail)
22. **OQ-MO-7**: the route for the Overall/Subject tabs (Analytics → Benchmarks recommended) and whether Home shows the compact bubbles. [Call with Mo, 15 Nov 2026 (recording)] (placement not fixed on the call)

### 11.3 Unverified assumptions (do not present as fact)
- **Pricing:**
  - £10k early survey + £10k individual performance intelligence + £5k official outcomes analysis, third complimentary in year one (£20k / £25k), per Euan 7 Nov;
  - the £15k minimum per university;
  - the bands £15k / £20k / £27.5k / custom.

  These are **working assumptions** and not signed.
- The 65p per contacted student WhatsApp allowance is a **planning allowance**, not a tariff.
- £75/month hosting is illustrative.
- WhatsApp rates are as researched on 8 Nov 2026 and must be rechecked.
- OfS TEF measures follow the 2026 consultation documents; the OfS will update them in 2027.
- The demo RAG heuristic and the £27k threshold.
- Holiday gap 19 Dec – 3 Jan.
- Design additions marked [DESIGN-ADD] were not requested by Euan.

### 11.4 Reference files to copy into the repo

Windows root: `C:\Users\euanm\CODING\RISE HE\`

| Copy from | Copy to (repo) | Purpose |
|---|---|---|
| `Demo\rise-he-portal-upgraded.html` (SHA256 7d203048…) | `docs/design/rise-he-portal-upgraded.html` | **Visual source of truth** (41 screens) |
| `REFS\02-pulse-ui-kit\pulse-ui-kit\` (86 files) + `pulse-ui-kit.zip` | `components/ui`, `components/admin`, `app/globals.css` per §7.1 | Design system |
| `REFS\03-docs-specs\RISE-HE-University-Admin-FINAL-Specification-2026-11-09.md` | `docs/source/` | Admin spec + verbatim survey (Appendix S) |
| `REFS\03-docs-specs\rise-he-cursor-build-spec-workspace.md` | `docs/source/rise-he-cursor-build-spec.md` | 8 Nov build spec + detailed acceptance tests |
| `REFS\03-docs-specs\project-pack-docs\01…05*.md` | `docs/source/project-pack/` | Business, launch, hosting, sprint, methodology |
| `REFS\03-docs-specs\BNU-HE-Question-Set.pdf` | `docs/source/` | Survey question-set companion |
| `REFS\03-docs-specs\RISE-Portal-sidebar-guide.pdf`, `RISE-Graduates-HE-Stakeholder-overview*.pdf` | `docs/source/` | Earlier IA (superseded) and stakeholder framing |
| `REFS\04-branding-assets\rise-he-logo.png`, `rise-he-header.png`, `logo-small.png`, `bnu-logo.svg`, `rise-he-portal-preview.webp` | `public/brand/` (+ seed tenant logos) | Logos |
| `REFS\01-screenshots-klaviyo-pulse\01,02,03,04,08-LOCAL-*.png` | `docs/design/inspiration/` | Pulse dashboard, Klaviyo profiles table, flow builder, profile details, home/assistant |
| `REFS\06-pulse-showcase-pdf\ORIGINAL-LOCAL-SBD_Academy_Platform_Showcase.pdf` | `docs/design/inspiration/` | Pulse visual patterns only |
| `REFS\05-other-user-refs\Rise-client-income-vs-outgoings-model.xlsx` | `docs/finance/` (internal only) | Finance model |
| `REFS\06-manifest\MANIFEST.md` | `docs/source/` | Inventory |
| `HESPA-Conference-Session-Discussion-Proposal-Mohammed-Yakub.docx` | — (context only; do not brand in product) | Early-engagement model (§5.10) |

**Box copies** (if working on the box): `/workspace/rise-he-portal-upgraded.html`, `/workspace/RISE-HE-University-Admin-FINAL-Specification.md`, `/workspace/rise-he-cursor-build-spec.md`, `/workspace/pulse-ui-kit/`, `/workspace/risehe-whatsapp-demo.html` (survey simulator, 46 nodes), `/workspace/rise-he-project-pack/`, `/workspace/tef-research/` (OfS methodology text).

**External references (inspiration only; no branding copied):**
- Pulse repo: https://github.com/euanAB/pulse
- Klaviyo flows: https://www.klaviyo.com/uk/features/flows · https://help.klaviyo.com/hc/en-us/articles/115002774932
- Klaviyo billing: https://help.klaviyo.com/hc/en-us/articles/115000976672
- Klaviyo campaigns: https://help.klaviyo.com/hc/en-us/articles/115005054847
- Bucks logo source: https://www.bucks.ac.uk/

---

## 11A. Additions from the raw chat and call-relay review (15 Nov 2026)

> Added after the full read of the exported transcript (every user message and every `the call` relay, §0.3). Each item below either was **missing** from the earlier draft or was only **implied**, and is now explicit. Tags: **[REQ-CHAT raw]** = Euan's typed message; **[REQ-CALL raw]** = a `the call` relay (call date in brackets where the relay itself shows it, otherwise "date not shown"). Where an item conflicts with a later instruction, the later one wins and the conflict is stated.

### 11A.1 Survey content and personalisation (feeds §4.10, §4.15, Appendix A)

1. **Salary annualisation hint on the salary question.** Show this helper text under "What is your current salary range?" on every channel: *"If paid hourly: rate × 2000 if full time, rate × 1000 if part time."* Bands stay `<24k, 24–27k, 27–30k, 30–33k, 33–36k, 36–39k, 39–42k, 42–45k, >45k`. In assisted (phone) mode, the advisor form shows a small calculator (hourly rate + FT/PT → band) that pre-selects the band; the advisor must confirm it. [REQ-CHAT raw, 7 Nov survey paste; calculator = DESIGN-ADD]
2. **Merge fields used in the pasted opener**: `{{1}}` (graduate first name), `{college name}`, `{course_title}`, `{support links}`, `[# careers contact info #]`, plus the sender persona name ("Jenni" in the example). Builder must offer these as insertable variables. Missing values must block send with a clear message (never send a raw `{course_title}`). The sender persona name is a per-tenant setting (Settings → Messaging), not hard-coded. [REQ-CHAT raw, 7 Nov; persona setting = DESIGN-ADD]
3. **University name in free-text prompts** ("what can **BNU** do to help you get on the right track…") is a tenant variable (`{uni_short_name}`), not literal text. [REQ-CHAT raw]
4. **Two survey templates in the library.** Seed both as read-only system templates the tenant can duplicate:
   - **"2026 HE Version 3"**: the Flow Survey builder default from 20 Dec 2026. Main activity has 7 answers, including Looking to start a business. See Appendix A.
   - **"2026 HE Version 2"**: the one Euan said "this is the one we are looking at" on 7 Nov. Kept as a library template. Student Hub still uses this Version 2 demo.
   - **"2026 HE" (earlier version)**: employment type options *My role required a degree / did not require a degree / self-employed, freelance or own business / volunteering or unpaid*; job title + company; employment start date ("a rough estimate is fine, like September 2023"); seeking a new job/promotion; education branch (*applying for* vs *partaking in* further study; course name, institution, course end date, looking for employment Y/N); opener options incl. *Taking a year out* and *Not planning to join the job market or do further study*; careers-support close with *I'll check it out now / Who can I contact for careers support? / Not right now…* and the Graduate Outcomes reminder close ("all UK university leavers will be contacted fifteen months after graduation…").
   Keep the earlier version's branching exactly as pasted. Where its routing digits are ambiguous, mark them **[OPEN]** rather than guess. [REQ-CHAT raw, 7 Nov pastes]
5. **Careers support links per tenant.** Settings → Branding & messaging → **Careers support links**: an ordered list (label + URL, optional "linktree" style landing page on the hosted survey domain), used for `{support links}`. The pasted flow asked the university to "provide careers support options… links that we can format in a linktree, website pages, or any existing linktrees". Includes a **careers contact info** field (email/phone) for `[# careers contact info #]`. [REQ-CHAT raw]
6. **"Just for now, reply back with a number from 1 to 7…" helper** (Version 3) and "If you are doing more than one of these things, select the option you consider as your main activity" are part of the opener and must render on WhatsApp and as helper text on the branded page. Version 2 used 1 to 6. [REQ-CHAT raw; Version 3, 20 Dec 2026]

### 11A.2 WhatsApp channel configuration (feeds §5.6, §6.3, §4.13.4)

1. **Interactive message options.** The builder's WhatsApp step supports numbered text, quick-reply buttons, a list, and one link button to the branded page. The card states which format will be used. Checked against Twilio Content templates and Meta interactive messages on 16 Nov 2026 [REQ-CHAT raw; limits lookup closed by that check]:
   - **List picker** (`twilio/list-picker`): 1–10 items, item title 24 characters, description 72, body 1,024. Session only. It cannot be submitted for WhatsApp approval and cannot start the conversation.
   - **Quick reply inside the 24-hour window**, not approved: at most 3 buttons, title 20 characters.
   - **Quick reply as an approved template**: 1–10 buttons. This can open a business-initiated chat. A variable cannot sit at the very start or end of the body, and two variables cannot sit next to each other.
   - **11 or more choices** (life satisfaction 0–10 is 11): numbered text inside the session, or a number question. Never a list or buttons.
   - **First message** of a journey is always an approved template: quick replies (main activity has 6 options, so a list is illegal as the opener) or one link to the branded page. Later questions use buttons or a list only after the graduate has replied. If the window is shut, the step is a resume template, and the chat continues only after they reply.
   - Over a limit, the step is an alert and Review cannot be submitted. Template review times and utility-versus-marketing rates stay **[OPEN]**. Do not hard-code prices. [REQ-CHAT raw]
2. **Adaptive per-student channel routing** (beyond the stage reminders already in §5.6). Store each student's **last position (question)** and **last channel**. Configurable rules, editable in the campaign's Channel strategy panel:
   - not opened anything → send the branded page link first;
   - opened but not started → reminder message;
   - clicked once → treat as likely to click again (prefer link);
   - dropped off **past a threshold question** (default "past question 5", configurable) → continue the remainder **in WhatsApp**, inside the customer-service window, because it is cheaper.
   The goal is the lowest cost per completion with no friction. The current cost per candidate is "around £2" and the cheapest configuration is wanted. Show the rule set as a readable list plus the estimated cost impact. [REQ-CALL raw (date not shown): routing call; "£2" = REQ-CALL raw]
3. **Resume templates per drop-off point.** Pre-approved WhatsApp templates for each resume point (e.g. "pick up from question N"), managed in Settings → Messaging → Templates with status (draft / submitted / approved / rejected) and expected review time. Meta's approval timing (typical, worst case, expedite, bulk submission) was requested as research. Treat it as **[OPEN]** and show the "submitted" date so admins can plan before the Jisc buffer. [REQ-CALL raw (date not shown)]
4. **Sender number per university.** Options to support in Settings → Messaging → WhatsApp sender:
   - (a) use the university's existing WhatsApp Business number;
   - (b) a new number provisioned per client (e.g. Bucks, Birkbeck);
   - (c) a **new "disposable" number** for liability separation (Euan's preference raised in chat).
   Each number carries a display-name verification status with Meta and a profile picture (per uni). The model of one Twilio account managing many client numbers (subaccount per university) is **[OPEN]** pending cost research (UK number cost, monthly hold fee). [REQ-CHAT raw "for liability… a new disposable number"; REQ-CALL raw (date not shown)]
5. **Cost explainer copy**: tooltips in Billing/Finance explain the "customer service window" (24 h after the student's last inbound message) and that voice notes cost the same as text (charged per message category, not per KB). [REQ-CHAT raw "what does customer service window mean"; REQ-CALL raw]

### 11A.3 Finance and forecasting (feeds §4.14.4, §6.8)

1. **Spend forecast calculator** on Finance: inputs = students contacted, replies, full completions, messages per route, per-message rates by category, hosting. Defaults = **1,000 students / 500 reply / 300 fully complete** (Euan's scenario), with a **chart of predicted expenses** broken down by category. Rates are editable and dated ("checked on…"). [REQ-CHAT raw]
2. **Pricing model switch**: per student contacted (65p planning allowance) **or** per completed survey; and **pricing bands**. Shown as plan data, never hard-coded. Plus a RISE-internal **5-clients-on-lower-spec** income-vs-outgoings view that matches the editable Excel model, broken down "to the T" (per-survey WhatsApp, hosting). [REQ-CHAT raw]
3. **Service packaging, as first written by Euan's HE specialist** (for §5.12, still an assumption):
   - graduate survey with all details: **£10k**
   - analysis + TEF and league-table traffic lights with amber/red reasons and suggested actions: **£5–10k**
   - annual analysis of HESA Graduate Outcomes results incl. poorly performing subjects and a CUG league-table prediction (overall + subject): **£5k**
   The later working assumption (10k + 10k + 5k, third complimentary in year one) supersedes it. Both stay [ASSUMPTION]. [REQ-CHAT raw "take this data dump"]

### 11A.4 Client onboarding (operator console §1.5, plus the university's first-run experience)

1. **Operator onboarding sequence**, in this order [REQ-CALL raw, 8 Nov onboarding call]:
   1. Create prospect: university URL, name, logo, contract(s), expected **student profile count**, account notes.
   2. Generate a **draft template agreement** from the prospect record → send for click-to-sign. This is a human-approved send; the platform drafts and the operator sends.
   3. After signature, the **nominated contact** gets their login.
   4. That person adds admins, billing and careers team users.
   5. RISE admins upload domain, logo and **favicon**.
   6. Subdomain provisioned via Cloudflare, then mapped to the web host (Plesk API or manual). Euan: "I'll add it at the time that they're going to sign the contract… once it's added to Cloudflare, I'll just map it to Plesk."
   7. The client gets campaign-builder access with a **pre-drafted campaign**.
   8. The client creates its first campaign.
   9. Billing is added.
2. **University first-run "Getting started" checklist** (Klaviyo-pattern, adapted, not copied): a checklist card on the Dashboard with progress indicator (e.g. Add users → Upload branding → Verify domain → Import graduates → Configure cohort timing → Review pre-drafted campaign → Send test → Add billing). It **disappears once complete** (with "show again" in Settings → Help). Empty states link to the relevant step. [REQ-CALL raw: Klaviyo onboarding/nav research request; exact steps = DESIGN-ADD]
3. **Plesk subdomain API** as a host option: if hosting stays on Plesk, the provisioning job may add the subdomain through Plesk's API, with the `plesk bin subdomain` CLI as fallback. It is behind the same `DomainProvisioner` interface as Cloudflare, so the host can change. **[OPEN]** until the host is chosen. [REQ-CALL raw; REQ-CHAT raw "Plesk is sufficient right?… all under one project with subdomains like my Pulse project"]
4. **`.ac.uk` domains**: RISE itself is unlikely to be eligible (Jisc eligibility policy); Euan asked for an eligibility-assessment email to be drafted later. Product impact: the platform must not assume a RISE `.ac.uk` domain. Universities use their own `.ac.uk` subdomain through custom domains (§6.5). [REQ-CHAT raw]
5. **"Quickest way to integrate this webpage"**: offer the university (a) a plain link/QR to the branded page and (b) an optional embeddable snippet (iframe) for their own site. The embed is **[OPEN]**, only if their CSP allows. [REQ-CHAT raw question; options = DESIGN-ADD]

### 11A.5 Users, personas and positioning

1. **Marketing persona.** The stakeholder copy Euan dictated says "**Marketing runs graduate outreach**; careers gets intelligent reporting". Campaign creation and sending therefore needs to be grantable to a marketing user. Implement it as the **Data team** role (campaign configuration) by default, with an optional **"Marketing"** role label **[OPEN]**: same campaign permissions, no RAG overrides. [REQ-CALL raw, 8 Nov stakeholder PDF]
2. **Research team / board output.** "The AI compiles insights across dozens of students and hands the research team board-ready analysis." This confirms the AI panel's **cohort summary → board-ready export** (PDF/DOCX/slide outline) from Reports. The export is a draft for human review. [REQ-CALL raw, 8 Nov]
3. **Positioning line for in-app About/Help and the login page**: "built around TEF… replaces the separate campaign portal, builder, reporting dashboard and action tool with one connected system". Use this as product copy, not as a claim of TEF outcomes. [REQ-CALL raw, 8 Nov]
4. **Audience confirmation**: designed for the **data analyst inside the client institution** (a university). [REQ-CHAT raw]

### 11A.6 Design and UX rules surfaced in the raw chat

1. "**Make it look real… beautiful and not built with AI standard blocks**." No generic card-grid look: use real hierarchy, varied density and purposeful charts. Applies to every page. [REQ-CHAT raw]
2. Visual references to keep in `docs/design/refs`: the Dribbble "Financial Data Analytics SaaS Dashboard" and "Sales Analytics B2B Dashboard" shots (unique dashboard look), **Wonkhe** (HE sector tone/data presentation), Klaviyo Flows and the flow-builder help article, `github.com/euanAB/pulse` ("more futuristic and AI enabled… hybrid with Klaviyo"). [REQ-CHAT raw, 7–8 Nov]
3. **Tableau.** Euan first mentioned "Dashboard in this head… Tableau", then chose a web dashboard. Product consequence: keep a **BI-friendly export** (CSV/Parquet of the metric layer with definitions) so a university can rebuild views in Tableau. A live Tableau connector is **[OPEN]**. [REQ-CHAT raw 8 Nov + card answer]
4. **Live journey view ("follow through the live diagram")**. In the admin overview and on the graduate record, show the survey flow diagram with the graduate's **answered steps and route highlighted** and the **current step marked**. Clicking a node opens an inspector (question, answer, channel, time). This is the production version of the Nov 7 WhatsApp demo's "Admin overview · live journey flow" with its settings. [REQ-CHAT raw "add an option to admin overview with settings and follow through the live diagram… like Klaviyo flow"]
5. **Graduate-view simulator**: alongside Preview, the builder offers an interactive step-through ("Graduate preview") that runs the real branching with test answers, in sandbox only, sending nothing. [REQ-CHAT raw, 7 Nov WhatsApp demo request; production form = DESIGN-ADD]
6. **Demo-file note** (not product): the sales demo remains one shareable HTML that can be hosted on Plesk. [REQ-CHAT raw]

### 11A.7 Milestone wording (feeds §10)

Euan first wrote "send first comms by 18 Jan, uni to the students, platform ready by then". He then refined it in the next messages: first comms **to potential client universities in early Jan**, **demos bookable from 18 Jan**, universities **signed, set up and ready to send to students and alumni by end of Feb 2027**. §10 follows the refined version. The platform should still be **demo-ready by 18 Jan**. [REQ-CHAT raw t25u–t27u]

### 11A.8 Context captured but deliberately **not** built into the university portal

- **OfS policy notes and the prospect list** (Requires Improvement → 10% recruitment reduction; Bronze → no growth; targeting likely-RI providers with their public TEF numbers; the illustrative 2,000-student revenue-loss scenario; the named-provider notes such as Goldsmiths, Northern School of Art and others). These are **sales and positioning context** for RISE, not university-portal features. If they are ever built, they belong in the RISE operator console as a "prospect intelligence" list, using only public data. Euan's note says these will be researched later. [REQ-CHAT raw "take this data dump"; claims unverified]
- Company naming, SIC code, the ClickUp space and sprint plan, the launch plan, the logo creation, the stakeholder PDF and the sidebar-guide PDF. These are business deliverables, not features.
- "Couriers": still no feature (Appendix B #33).
- The meeting-recording (MP4) summarisation question on 15 Nov is unrelated to the portal.
---

## 11B. Changes from the call with Mo, 15 Nov 2026 (recording): index

Source for every row: **[Call with Mo, 15 Nov 2026 (recording)]**. Each change was folded into the sections listed. This index only points to them.

| # | Change | Sections changed |
|---|---|---|
| M1 | Client data file: 12 required fields (HESA SID/HUSID, Student ID, First/Last name, Phone, Taught/Registered, Email, Course Mode, Course Level, Domicile, Course Name, CAH2 if available); course → CAH2 mapping | 3.3, 3.7, 4.6.1, 10 (P1a), App. C |
| M2 | Overall tab "1. Overall performance against benchmark" as three coloured rating bubbles with "X students till {rating}"; not a table | 3.5, 4.2A.1, 5.1.7, 10 (P1a) |
| M3 | Subject tab table, exact columns, master row per CAH2 subject expanding to three indicator rows; rating rules from Euan | 3.5, 4.2A.2, 5.1.7, 11.2 (OQ-MO-1) |
| M4 | Population red shares per indicator; headline = progression red AND ≥1 other red | 3.5, 4.2A.3, 5.1.8 |
| M5 | Traffic-light indicator → TEF-level explanation; Loom not yet reviewed | 3.5, 4.7, 5.2, 11.2 (OQ-MO-2) |
| M6 | "Objectives" first step in campaign setup; target TEF rating drives students-needed targets | 3.4, 4.9.1, 5.13, 10 (P1a) |
| M7 | Portal changes before users/roles; launch end of January 2027; Feb conversations; timeline after scaffolding; Twilio dependency | 10 (warning box, P1a/P1b), 6.3, 11.2 (OQ-MO-5) |
| M8 | Action items for Mo and Euan; "Purlos" name unclear | 10 (action table), 6.3, 11.2 (OQ-MO-3, OQ-MO-4) |

## Appendix A — 2026 HE Version 3 survey catalogue (seed data)

> See also §11A.1: the salary annualisation hint (hourly × 2000 FT / × 1000 PT), merge fields (`{{1}}`, `{college name}`, `{course_title}`, `{support links}`, careers contact), the per-tenant careers support links, and the earlier "2026 HE" and Version 2 templates kept in the library.

Source: Euan's pasted 2026 HE Version 3 text (19/11/2026), as recorded in the 20 Dec Flow Survey remake spec. **Status:** a demo reconstruction. **HE specialist review is required before live use** (release gate 8). Salary does not gain "Prefer not to say". Self-employed income keeps the Version 3 wording.

**Seed wording placeholders:**
- "Alex" / `{{1}}` → `{first_name}`
- "Jenni from University" → `{sender_name} from {university}`
- "BA Example" / `{course_title}` → `{course_name}`
- "University" / "Uni" / "BNU" → `{university_short}`
- the example careers URL → tenant `careers_url`
- `careers@bnu.ac.uk` → tenant careers email

`fitPlans` and `useSkills` use dynamic wording via `activityNoun(ans)`: "current work" / "current study" / "current activities". The noun per pathway stays **[OPEN]** for HE review. The Version 3 paste uses "my current work".

### A.1 Branching `plan(ans)`

1. Always ask `activity` first:
   1. Employed/Self-employed
   2. In education
   3. Working on a professional portfolio
   4. Looking for a job
   5. Looking to start a business
   6. Applying to study a course
   7. Other
2. activity=1 → `empType`:
   - FT/PT → `jobTitle`, `jobStart`, `qualReq`, `salary`, `seeking`
   - self-employed → `selfTitle`, `selfIncome`, `selfStart`, `seeking`
   - volunteering → `volRole`, `volStart`, `seeking`
   - then `seeking`=Yes → `seekSupport`
3. activity=2 → `eduLevel`, `eduCourse`, `eduInst`, `eduEnd`.
4. activity=3 → `portDetails`, `returnIntent`; if returnIntent ∈ {year out, further in future} → `returnType`.
5. activity=4 → `jobsWanted`, `hadInterviews`, `upcoming`; then:
   - upcoming=Yes → `interviewWhen`
   - upcoming=No → `blocker`; blocker=Other → `blockerOther`
   - then `jobSupport`
6. activity=5 → `bizType`, `bizSupport`.
7. activity=6 → `appLevel`, `appInst`, `appStart`, `appOffers`, `appSupport`, `appBackup`.
8. activity=7 → `otherWhat`, `otherDetails`, `returnIntent` (→ `returnType` as in step 4).
9. Shared Reflection block for every route, stored once:
   - `useSkills`; if answer ≥3 → `skillsWhy`; if skillsWhy=Other → `skillsOther`
   - `fitPlans`; if answer ≥3 → `plansWhy`
   - then `cfSubject`, `cfProvider`, `cfQual`, `cfDiff`, `life` (0–10)
10. Shared Closing block, stored once: `helpful`, then the closing message with careers contact details and neutral GO information pointing to graduateoutcomes.ac.uk. No coaching.

**Metric tags:**
- `activity` + `empType` + SOC-coded `jobTitle` feed the progression proxy
- `useSkills` → skills use
- `fitPlans` → future-plan fit
- `salary` / `selfIncome` → earnings estimate
- `skillsWhy` → curriculum feedback
- `life` → support context only

**Purpose** (one per question; drives the builder bank, the delete confirmation, and completion):
- **Regulation / reputation** (`regulation`): `activity`, `empType`, `jobTitle`, `selfTitle`, `salary`, `selfIncome`, `fitPlans`, `useSkills`. These are the TEF or league-table inputs above. They are the bank in the question canvas. Deleting or retagging one requires the TEF or League Tables confirmation.
- **Feedback** (`feedback`): `plansWhy`, `skillsWhy`, `skillsOther`, `seekSupport`, `jobSupport`, `bizSupport`, `appSupport`, `cfSubject`, `cfProvider`, `cfQual`, `cfDiff`, `life`, `helpful`. Life satisfaction stays support context, not a TEF measure. The four "choose again" questions stay here; they are not TEF or league-table inputs.
- **Business intel** (`business_intel`): the rest of the catalogue (course and application details, dates, interviews, blockers, qualification required, business type, and so on).
- **General** (`general`): the default for a blank question added in the builder.

A graduate is 100% complete when every `regulation` question that is still on the flow and on their branch has an answer. An employed graduate is not waiting on course level. An in-education graduate is not waiting on salary. The percent is regulation questions answered divided by regulation questions on that path.

**WhatsApp message count per completed route** (conversational mode): about 12–20 outbound. Typical totals by pathway are in the Version 3 remake spec §4.14.

### A.2 Question nodes

| Key | Label | Type | Options | Wording (seed; HE review required) |
|---|---|---|---|---|
| `activity` | Main activity | choice | Employed/Self-employed; In education; Working on a professional portfolio; Looking for a job; Looking to start a business; Applying to study a course; Other (travel, caring for someone, retired etc) | Hi {first_name} it's Jenni from {university} 👋 Since completing the {course_name} course, we want to continue to support you with your career as a graduate. To help us provide tailored support, are you...? You can just answer back by typing in either 1, 2, 3, 4, 5, 6 or 7. |
| `empType` | Employment type | choice | Full-time employment; Part-time employment; I am self-employed, working freelance, or running my own business; I am volunteering/in an unpaid role | Thank you for answering some key questions to help see how you're doing, and well done for finding employment! Which of these best describes your employment? |
| `jobTitle` | Job title | text | free text | Thanks for confirming. To ensure we can find the best support for you, please confirm your job title. Just type below! |
| `jobStart` | Employment start date | text | free text | Final couple of questions now. Please confirm the start date of your employment. A rough estimate is fine, like, September 2025 or January 2026 📅 |
| `qualReq` | Qualification required? | choice | Yes, both the level and subject of qualification was a formal requirement; Yes, the level of qualification was a formal requirement; Yes, the subject of the qualification was a formal requirement; Yes, while the qualification was not a formal requirement it did give me an advantage; No, the qualification was not required; Don't know | Did you need the qualification that you completed a year ago to get the job? |
| `salary` | Salary band | choice | <24k; 24-27k; 27-30k; 30-33k; 33-36k; 36-39k; 39-42k; 42-45k; >45k | What is your current salary range? (if paid hourly: rate x 2000 if full time, rate x 1000 if part time) |
| `selfTitle` | Self-employed title & business | text | free text | Amazing! To ensure we can find the best support for you, please confirm your job title and the name of your company/service. |
| `selfIncome` | Est. annual income | choice | <24k; 24-27k; 27-30k; 30-33k; 33-36k; 36-39k; 39-42k; 42-45k; >45k | What is your estimated annual income from employment? |
| `selfStart` | Self-employment start date | text | free text | Last question about your employment! Please confirm the start date of your self-employment. A rough estimate is fine, like, September 2025 or January 2026 📅 |
| `volRole` | Volunteering role & organisation | text | free text | What is your volunteering role and company? |
| `volStart` | Volunteering start date | text | free text | When did you start volunteering? A rough estimate is fine, like, September 2025 or January 2026 📅 |
| `seeking` | Seeking new job/promotion | choice | Yes; No | Last question about your employment! Are you currently seeking a new job or a promotion? |
| `seekSupport` | Support wanted (job/promotion) | text | free text | How can we support you in this process? |
| `eduLevel` | Course level | choice | Undergraduate; Postgraduate; PhD; Other | Thank you for answering some key questions to help see how you're doing, and well done for starting a new course! What type of course is it? |
| `eduCourse` | Course name | text | free text | What course are you studying? Just type your full course name below! For example, MA Environmental Humanities... |
| `eduInst` | Institution | text | free text | Where are you studying? Just type the institution below. |
| `eduEnd` | Course end date | text | free text | When does the course end? A rough estimate is fine, like, September 2026 or January 2027 📅 |
| `portDetails` | Portfolio details | text | free text | Thank you for answering some key questions to help see how you're doing. With regards to your professional portfolio, could you please provide more details about your activities, if applicable? |
| `jobsWanted` | Jobs sought | text | free text | Thank you for answering some key questions to help see how you're doing. With regards to your job search, what sort of jobs are you looking for? |
| `hadInterviews` | Had interviews | choice | Yes; No | Have you had any interviews? |
| `upcoming` | Upcoming interviews | choice | Yes; No | Do you have any upcoming interviews? |
| `interviewWhen` | Interview date | text | free text | When is your interview scheduled?(estimate if not confirmed) |
| `blocker` | Blocker | choice | Rejection before interview; Rejection following interview; Other | What's been the blocker to getting a job offer in the past? |
| `blockerOther` | Blocker (other) | text | free text | Please Specify |
| `jobSupport` | Support wanted (job search) | text | free text | How can we support you in this process? |
| `bizType` | Business type | text | free text | Thank you for answering some key questions to help see how you're doing. With regards to starting your business, what sort of business are you looking to start? |
| `bizSupport` | Support wanted (business) | text | free text | How can we support you in this process? |
| `appLevel` | Applying for level | choice | Undergraduate; Postgraduate; PhD; Other | Thank you for answering some key questions to help see how you're doing. With regards to your applications to pursue further study. What type of course are you applying to? |
| `appInst` | Institutions applied to | text | free text | Which institutions have you applied to? |
| `appStart` | Planned start | text | free text | When are you planning to begin your studies? (e.g., September 2026, January 2027, next semester) |
| `appOffers` | Offers | choice | Conditional; Unconditional; Not yet | Have you received offers yet? |
| `appSupport` | Support wanted (applications) | text | free text | Is there anyway we can support you in this application process? |
| `appBackup` | Backup plan | text | free text | What is your backup plan if your application is unsuccessful? |
| `otherWhat` | Current activity | choice | Travel; Caring; Retired; Other | What are you up to? |
| `otherDetails` | Activity details | text | free text | Could you please provide more details about your activities, if applicable? |
| `returnIntent` | Return intention | choice | Yes, just taking a year out; Yes, but further in the future; Not in the foreseeable future | Do you intend to return to studies or employment in the future? |
| `returnType` | Plan to return to | choice | Studies; Employment; Self-employment | What would you plan to return to? |
| `useSkills` | Using what I learned | choice | Strongly agree; Agree; Neither agree nor disagree; Disagree; Strongly disagree | To what extent do you agree or disagree with this statement: I am using what I learned during my studies in my current {activity}? |
| `skillsWhy` | Skills reason | choice | I feel that my learnings did not benefit the path I ultimately chose; My learnings would benefit my preferred activity, but I am currently pursuing something else; Other | Why is this? |
| `skillsOther` | Skills reason (other) | text | free text | Please Specify |
| `fitPlans` | Fits future plans | choice | Strongly agree; Agree; Neither agree nor disagree; Disagree; Strongly disagree | To what extent do you agree or disagree with this statement: My current {activity} fits with my future plans? |
| `plansWhy` | Future plans & support | text | free text | Why is this, what are your future plans and what can {university_short} do to help you get on the right track with them? |
| `cfSubject` | Again: different subject | choice | Very likely; Likely; Neither likely nor unlikely; Unlikely; Very unlikely; Don't know | If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Do a different subject |
| `cfProvider` | Again: different provider | choice | Very likely; Likely; Neither likely nor unlikely; Unlikely; Very unlikely; Don't know | If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Study at a different provider |
| `cfQual` | Again: different qualification | choice | Very likely; Likely; Neither likely nor unlikely; Unlikely; Very unlikely; Don't know | If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Work towards a different type of qualification |
| `cfDiff` | Again: something different | choice | Very likely; Likely; Neither likely nor unlikely; Unlikely; Very unlikely; Don't know | If you were to choose whether or not to do your course again, how likely or unlikely is it that you would: Decide to do something completely different |
| `life` | Life satisfaction (0–10) | scale | 0–10 | On a scale of zero (extremely dissatisfied) to ten (extremely satisfied), how satisfied are you with your life nowadays? |
| `helpful` | Careers info helpful | choice | Yes; No | As a graduate of {university}, you can continue to receive dedicated support from our Careers & Employability team. Check out all the support we provide here {careers_url} Has this been helpful? |
| `end` | Closing | end | — | Please be assured that the Careers team are at hand to help you. If you have any questions, please get in touch at {careers_email} 🙂 Finally, all UK university leavers will be contacted fifteen months after graduation to complete the national Graduate Outcomes Survey. Taking part in the survey allows us to shape and improve our support services and courses, and helps students make decisions about their own career journey. Please complete the survey when contacted, and you can find out more at www.graduateoutcomes.ac.uk Have a great day! |

---

## Appendix B — Requirement traceability (what Euan asked for, and where it came from)

> Rows 1–33 come from the first draft. They were re-checked against the raw chat and call relays on 15 Nov, and all 33 are confirmed by at least one raw message. Rows 34–60 were added from that review.

| # | Requirement | Source (chat / call / memory) | Brief § |
|---|---|---|---|
| 1 | Branded **RISE HE Portal**; HE graduate-outcomes analytics + targeted careers support | REQ-MEM 8 Nov | 1.1 |
| 2 | Analyst view is the default landing page; Careers is a separate CRM workspace for advisers | REQ-MEM 8 Nov (chat) | 1.2, 4.2, 4.12 |
| 3 | Six main tabs: Dashboard, Profiles, Campaigns, Careers, Settings, Billing; Profiles holds graduate records | REQ-MEM 8 Nov (Euan confirmed) | 4.0 |
| 4 | Reports (summary of clicks/completes/averages, per-campaign reports) and Traffic lights (clickable rows) added | REQ-CALL 9 Nov | 4.3, 4.4, 4.7 |
| 5 | Klaviyo-like layout: white workspace, navy accents, Composer-style AI panel docked right with the dashboard visible | REQ-MEM 8 Nov; REQ-CHAT 8 Nov screenshots | 4.1, 4.17, 7 |
| 6 | Pulse UI kit styling ("look in here… use this"); hybrid Pulse/Klaviyo from 8 screenshots | REQ-CHAT 9 Nov | 7 |
| 7 | RISE HE logo top-left, university logo top-right (after the "other way around" correction); demo uni = Bucks | REQ-CHAT 9 Nov; REQ-MEM 9 Nov | 4.1, 9.1 |
| 8 | One codebase with university subdomains, like Pulse; Cloudflare API for DNS | REQ-MEM 8 Nov (call/chat) | 2.2, 6.5 |
| 9 | University custom survey domain (`survey.uni.ac.uk`) with CNAME + SSL; MVP DNS may be manual at signing | REQ-CALL 8 Nov | 2.2, 6.5 |
| 10 | Unique per-student survey URLs acceptable | REQ-MEM 8 Nov | 2.2, 4.15 |
| 11 | Configurable per-cohort Jisc timing buffer (e.g. 3–6 months), calculated outreach dates, deadline-risk alerts, buffer status beside each RAG, admin/data controls | REQ-MEM 8 Nov; REQ-CALL 8 Nov | 4.13.3, 5.3 |
| 12 | Careers: overview numbers, prioritised tasks, people to contact, CRM monitoring, log calls/emails/WhatsApp, AI capture & collation of contact info | REQ-MEM 8 Nov | 4.8, 4.12 |
| 13 | Separate TEF and league-table RAG with amber/red reasons and suggested actions; optional overall toggle | REQ-CHAT 7 Nov; REQ-MEM 7 Nov | 4.7, 5.2 |
| 14 | TEF post-study indicators (progression, use of skills, earnings) as default analytics | REQ-CHAT (TEF research task) | 5.1 |
| 15 | Hosted white-label pages, cross-channel resume, stage reminders, careers manual outreach, phone-assisted queue | REQ-CALL 8 Nov | 4.12.5–6, 4.15, 5.6 |
| 16 | AI Composer core: grounded Q&A, draft campaigns, never sends without review | REQ-CALL 8 Nov | 4.17, 6.4 |
| 17 | Tickets, help, billing; users & invites; **90-day inactivity lock (confirmed)**; SSO required | REQ-CALL 8 Nov | 4.13, 4.14, 8.2–8.3 |
| 18 | Careers Team Analytics; five-origin answer provenance | REQ-CALL 8 Nov | 4.12.7, 5.4 |
| 19 | Finance tab (65p allowance vs actuals), Perlos import, per-university sandbox | REQ-CALL 8 Nov | 4.14.4, 4.6.1, 2.2 |
| 20 | My caseload columns: name, course, graduation year, graduation month + follow-along indicator | REQ-CALL 9 Nov | 4.12.3 |
| 21 | Allocation flow as a node-and-connection builder (not kanban) | REQ-CALL 9 Nov | 4.12.4 |
| 22 | Graduate record: email/call/note quick actions, call & contact summaries, recommended questions in AI panel, audit log, journey history, bottom metadata strip | REQ-CALL 9 Nov | 4.8 |
| 23 | Builder: Preview + "Send demo communication" beside it (Klaviyo-like); WhatsApp bubble preview | REQ-CALL 9 Nov | 4.10, 4.11 |
| 24 | Admin overview with live journey/flow diagram | REQ-CHAT 7 Nov | 4.2 |
| 25 | Per-university WhatsApp profile picture; disposable number idea | REQ-CHAT 8 Nov (OPEN) | 4.13.4 |
| 26 | Survey = 2026 HE Version 2 (pasted by Euan) | REQ-CHAT 7 Nov | App. A |
| 27 | Milestones: outreach early Jan 2027, demos from 18 Jan, two clients live/ready by end Feb 2027 | REQ-MEM 8 Nov | 10 |
| 28 | Goal 2 clients × £15k min; team Euan + 1 tech + 1 HE specialist | REQ-MEM 8 Nov | 1.1 |
| 29 | Pricing £10k + £10k + £5k, third complimentary year 1 (working assumption) | REQ-MEM 7 Nov | 5.12 |
| 30 | ClickUp project workspace 4569187 / space 1500650000002493 | REQ-MEM 8 Nov | 6.9 |
| 31 | Early-engagement model (baseline → intervention → follow-up → GO match) as product logic, unbranded | HESPA discussion doc, 15 Nov | 5.10 |
| 32 | Desktop (~1440 px) design canvas; design-only demo vs production function | REQ-CALL 9 Nov | 0.1, 4.1 |
| 33 | "Couriers" appeared only in an audit request; **no courier feature** | ADMIN-9NOV §10.9 | — |
| 34 | Salary helper "hourly × 2000 FT / × 1000 PT" on salary question; assisted calculator (DESIGN-ADD) | REQ-CHAT raw 7 Nov survey paste | 11A.1.1 |
| 35 | Merge fields `{{1}}`, `{college name}`, `{course_title}`, `{support links}`, careers contact; sender persona ("Jenni"); block send on missing values | REQ-CHAT raw 7 Nov | 11A.1.2 |
| 36 | University name in free-text prompts as tenant variable ("what can BNU do…") | REQ-CHAT raw 7 Nov | 11A.1.3 |
| 37 | Seed both survey templates: "2026 HE Version 2" (default, "the one we are looking at") and earlier "2026 HE" | REQ-CHAT raw 7 Nov | 11A.1.4 |
| 38 | Per-tenant careers support links (linktree-style) and careers contact info | REQ-CHAT raw 7 Nov flow text | 11A.1.5 |
| 39 | Quick-reply buttons / list messages / CTA buttons in the WhatsApp node, with fallback to numbered text | REQ-CHAT raw ("buttons and the quick replies… with options"); REQ-CALL raw (limits lookup) | 11A.2.1 |
| 40 | Adaptive routing on last position + last channel; drop-off threshold (default Q5) → finish in WhatsApp; cheapest config (current ~£2/candidate) | REQ-CALL raw (routing relay) | 11A.2.2 |
| 41 | Resume templates per drop-off point; template approval status and timing [OPEN] | REQ-CALL raw | 11A.2.3 |
| 42 | Sender number options: uni's existing number / new per client / disposable; display-name verification; Twilio subaccounts [OPEN] | REQ-CHAT raw; REQ-CALL raw | 11A.2.4 |
| 43 | Customer-service-window and voice-note cost explainers | REQ-CHAT raw; REQ-CALL raw | 11A.2.5 |
| 44 | Spend forecast calculator, defaults 1,000 / 500 / 300 + expense chart | REQ-CHAT raw 8 Nov | 11A.3.1 |
| 45 | Per-student vs per-completion pricing switch; pricing bands; 5-client lower-spec model "to the T" | REQ-CHAT raw 8 Nov | 11A.3.2 |
| 46 | Original packaging £10k / £5–10k / £5k (superseded by 10+10+5 assumption) | REQ-CHAT raw ("data dump") | 11A.3.3, 5.12 |
| 47 | Nine-step onboarding order: prospect → draft agreement click-to-sign → nominated contact login → users → domain/logo/favicon → Cloudflare then Plesk → pre-drafted campaign → first campaign → billing | REQ-CALL raw 8 Nov; Euan's call quotes | 11A.4.1, 1.5 |
| 48 | University "Getting started" checklist that disappears once complete (Klaviyo pattern adapted) | REQ-CALL raw (Klaviyo onboarding/nav research) | 11A.4.2 |
| 49 | Plesk subdomain API / `plesk bin subdomain` as host option behind a provisioner interface | REQ-CALL raw; REQ-CHAT raw | 11A.4.3 |
| 50 | No RISE `.ac.uk` assumption; eligibility email later | REQ-CHAT raw | 11A.4.4 |
| 51 | Branded page integration: link/QR + optional embed [OPEN] | REQ-CHAT raw | 11A.4.5 |
| 52 | Marketing persona runs outreach (Data team role by default; "Marketing" label OPEN) | REQ-CALL raw 8 Nov stakeholder copy | 11A.5.1 |
| 53 | Board-ready AI cohort analysis export for the research team | REQ-CALL raw 8 Nov | 11A.5.2 |
| 54 | Product positioning copy ("built around TEF… one connected system") | REQ-CALL raw 8 Nov | 11A.5.3 |
| 55 | Primary audience = data analyst inside the university | REQ-CHAT raw | 11A.5.4, 1.2 |
| 56 | "Look real, not AI standard blocks"; Dribbble, Wonkhe, Klaviyo and Pulse refs | REQ-CHAT raw 7–8 Nov | 11A.6.1–2 |
| 57 | BI-friendly export for Tableau; live connector OPEN | REQ-CHAT raw 8 Nov | 11A.6.3 |
| 58 | Live journey view with highlighted route, current step and node inspector | REQ-CHAT raw 7 Nov | 11A.6.4, 4.2 |
| 59 | Interactive graduate-view simulator (sandbox, no sends) | REQ-CHAT raw 7 Nov | 11A.6.5 |
| 60 | Milestone refinement: 18 Jan student comms → demos from 18 Jan; students contacted by end Feb | REQ-CHAT raw t25u–t27u | 11A.7, 10 |
| 61 | Client data file with 12 fields; validation; ImportMappingProfile | Call with Mo, 15 Nov 2026 (recording) | 3.3, 3.7, 4.6.1 |
| 62 | Course → CAH2 mapping step and table; "Unmapped subject" handling | Call with Mo, 15 Nov 2026 (recording) | 3.3, 4.6.1 step 3a |
| 63 | Overall performance as rating-coloured bubbles + "X students till {rating}" | Call with Mo, 15 Nov 2026 (recording) | 4.2A.1, 5.1.7 |
| 64 | Subject table, exact columns, expandable "{Subject} overall" master rows | Call with Mo, 15 Nov 2026 (recording) | 4.2A.2 |
| 65 | Rating/colour rules supplied by Euan; none invented | Call with Mo, 15 Nov 2026 (recording) | 3.5 RatingRuleSet, 11.2 OQ-MO-1 |
| 66 | Population red shares; headline progression + ≥1 other red | Call with Mo, 15 Nov 2026 (recording) | 4.2A.3, 5.1.8 |
| 67 | Traffic light explains which indicators drive the TEF colour; Loom basis pending | Call with Mo, 15 Nov 2026 (recording); Euan chat copy quoted in the call | 4.7, 5.2, OQ-MO-2 |
| 68 | Objectives step first in campaign setup; targets from target TEF rating | Call with Mo, 15 Nov 2026 (recording) | 3.4, 4.9.1, 5.13 |
| 69 | Portal changes before users/roles (P1a/P1b) | Call with Mo, 15 Nov 2026 (recording) | 10 |
| 70 | Launch end of January 2027, Feb conversations, conflict flagged; timeline after scaffolding; Twilio risk | Call with Mo, 15 Nov 2026 (recording) | 10, 6.3, OQ-MO-5 |
| 71 | Action items (Mo: scaffold, Twilio, mocks, timeline; Euan: rules, Loom, Twilio walkthrough) | Call with Mo, 15 Nov 2026 (recording) | 10, 11.2 |

---

## Appendix C — Master acceptance checklist (definition of done for v1)

- [ ] Tenant isolation passes across UI, API, exports, AI, jobs, storage and webhooks (CI).
- [ ] All 41 mockup screens are implemented with matching labels, controls, layout and tokens. Logos sit RISE top-left and tenant top-right.
- [ ] Every number is computed from events, reconciles across pages and drill-downs, shows numerator ÷ denominator, carries an as-of time, and shows "n/a" for a zero denominator.
- [ ] Official, proxy and individual-signal labelling is everywhere. There are no claims of TEF equivalence, ranking or guarantees, and no GO coaching.
- [ ] RAG engine: versioned, recalculated on save, never forced green, AI suggestions kept separate, overall toggle honoured.
- [ ] Buffer engine: exact dates for the W/B/L/C fixtures; "Needs verification" when W is missing or unverified; stage-aware statuses; the badge sits beside RAG; alerts are deduped; live campaigns are never silently changed.
- [ ] Provenance: five origins, UNKNOWN only on flagged imports, revisions not counted, staff credit only for CAREERS_* with assisted_by.
- [ ] Resume works across web, WhatsApp and phone. Completion cancels pending nudges. Missing read receipts are stored as unknown.
- [ ] No send without confirmation, consent/suppression checks at preview and send, idempotency and audit. Sandbox uses simulation only.
- [ ] Import: dry-run, idempotent, rollback, reconciliation, dedupe review.
- [ ] Auth: MFA, SSO (SAML/OIDC) security tests, the 90-day lock at gate and sweep, unlock rules, last-admin guard, invitation expiry.
- [ ] Custom domains and Cloudflare subdomains are provisioned with TLS and verified tenant binding.
- [ ] Billing and finance: data-driven plans, allowance vs actuals never summed, tenant-only visibility, plan changes as requests.
- [ ] GDPR: lawful basis per purpose, retention jobs, SAR/erasure, no PII in URLs or logs, DPA/DPIA gates.
- [ ] Accessibility WCAG 2.2 AA, restore test, incident runbook, release gates 1–8 signed.
- [ ] Demo tenants are fully synthetic and labelled; the BNU-branded demo carries the "not BNU performance" label.
- [ ] Call with Mo (15 Nov) items are present: the 12-field import with CAH2 mapping; the Overall bubbles (not a table) with students till next rating; the Subject master rows with the exact columns; the population red shares with the progression-plus-one headline; the traffic-light driving-indicator explanation; Objectives as the first setup step. No rating rules are hard-coded before Euan's are approved.
- [ ] §11A items are present: salary hint, merge fields with a missing-value send block, both survey templates, careers support links, interactive WhatsApp formats, last-position routing rules, resume templates, sender-number options, forecast calculator, onboarding checklist, live journey view, simulator, BI export.

*End of brief.*
