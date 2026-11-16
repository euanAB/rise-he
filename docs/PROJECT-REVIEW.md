# RISE HE Portal — project review

**Date:** 15 November 2026
**Status:** review, then P0 scaffold. The app shell and empty routes are in the repo. Schema, auth and working screens are still later phases.
**Sources read:** `AGENTS.md`, `.cursor/rules/rise-he-core.mdc`, `docs/webportal-project.md` (including §11A and appendices A–C), `docs/pulse-ui-kit/README.md`, `DEPENDENCIES.md`, `00-design/globals.css`, `docs/OPEN-QUESTIONS.md`, `docs/DECISIONS.md`, `docs/design/portal-v2.html` (final `PAGES.*` assignments win; earlier copies in the same file are overwritten), and a skim of `docs/design/archive/rise-he-portal-41-screens.html`.

The design HTML could not be opened in the browser. The browser tool rejects `file://` URLs. The inventory below is from the HTML itself.

Decisions taken in the same session are in `docs/DECISIONS.md`. They override the matching recommendation where the two differ.

---

## a. Product, users and roles

RISE HE Portal is one multi-tenant web app for UK universities: one codebase, one subdomain per university, tenant isolation in Postgres. It is not a separate install per client.

The primary user is the university data analyst. They run early graduate check-ins and read TEF-style post-study proxies: progression, use of skills, and earnings, with benchmarks and subject breakdowns.

Careers advisers get a separate CRM workspace: caseload, phone-assisted completion, and outbound contact. Channels are omnichannel and switched by the university. WhatsApp is the priority channel.

University admins manage users, roles, SSO, cohorts, the Jisc timing buffer, branding and domains. A billing contact sees the plan, usage and invoices, and does not see graduate records.

RISE operators and RISE finance use a separate console, built after the university portal. They provision tenants and see cross-tenant finance. That console is not in the university sidebar.

Official OfS/Jisc figures, RISE early-survey proxies, and individual red/amber/green support lights stay separate and labelled. A light is never an official TEF grade, a league rank, or a promise that support will move someone from red to green.

The 90-day inactivity lock is mandatory. Selecting, opening, assigning or drafting never sends. Every send needs a human confirmation, a consent check, and an audit row. The assistant drafts; a person decides.

The demo workspace matches portal-v2: one Buckinghamshire New University tenant, signed in as Euan. Every figure is synthetic example data and must say it is not real Bucks performance. Prices on screen are example plan data, not a signed fee.

---

## Decisions taken with this review

| Decision | Effect |
|---|---|
| Navigation follows portal-v2 | Home, Analytics, Students, Traffic lights, Goals, Campaigns, Careers, Inbox, Hosted page, then Notifications, Support, Settings, Billing. Brief names stay as aliases. |
| Channels are omnichannel | The university turns channels on or off. WhatsApp is the priority. SMS is allowed when that tenant enables it. This overrides brief §6.3, which said SMS is not a channel. |
| Stack | Next.js (App Router) and React, Drizzle, PostgreSQL with row-level security, hosted on Plesk. |
| Demo identity | One Bucks workspace, as in portal-v2, signed in as Euan. Still labelled example data. |
| What we build next | The P0 scaffold. How far the 15 Jan demo goes is decided after that scaffold exists. |

Look and layout otherwise follow portal-v2 (decision of 15 Nov, already in the log). Behaviour follows the brief, except the channel decision above. Brief §0.1 still names the 41-screen archive as the visual source of truth. That sentence is stale. Correct it the next time the brief is edited. This review does not edit the brief.

---

## b. Screen inventory

Routes are the final v2 router. Brief section numbers are where the behaviour lives. Pulse components are the kit pieces to use. Anything the kit does not have is built under `components/rise`.

Global chrome on every portal page: left rail (`sidebar` pattern from the kit shell), sticky top bar (RISE HE logo left, university logo right, search), account menu, toasts (`sonner`). The assistant dock is closed until Ask RISE, then expandable. v2 also has a first-visit welcome dialog, a getting-started checklist on Home, and a guided-tour overlay.

| Screen | Brief | What v2 shows | Pulse / RISE components |
|---|---|---|---|
| Home (`#home`, alias `#dashboard`) | §4.2 | Ask RISE hero, org light strip (TEF, objectives, overall, Jisc-ready), getting-started checklist, pick-up cards, outcomes KPIs, completion and subject charts, engagement funnel, proxy disclaimer | `page-header`, `stat-card`, `sparkline`, `chart`, `card`, `progress`, `skeleton`, `empty`. RISE: `CampaignSelect`, `Funnel`, `EnvBanner` |
| Analytics · Dashboards | §4.3 | Engagement-state cards, funnel, answer-origin chart, per-campaign table, WhatsApp read-unknown note | `stat-card`, `chart`, `table`, `badge`, `alert` |
| Analytics · Metrics | §5.1, §4.3 | Seven metrics with status and sparkline. A metric opens a drill-down: definition, trend, breakdown, graduates who miss it | `table`, `chart`, `sheet`, `badge`. RISE: `RagBadge`, `MethodologySheet` |
| Analytics · Benchmarks | §5.1.5 | Proxy versus an OfS-style comparator, subject bars, year-on-year chart. Comparator is labelled placeholder | `table`, `chart`, `alert` |
| Analytics · Deliverability | §5.5, §6.3 | Sent, delivered, failed, read-unknown by channel, including SMS, plus an issues list | `stat-card`, `chart`, `table`, `alert` |
| Analytics · Custom reports | not a numbered screen; §3.7 `ExportJob` | Saved reports and a bar/table builder | `form`, `select`, `chart`, `table`, `dialog` |
| Students · Profiles (`#students`, alias `#profiles`) | §4.5 | Campaign filter, search, course and list filters, bulk select, virtualised table: profile, student ID, course, progress, TEF and uni lights, timing, next action, adviser | `table`, `input`, `checkbox`, `select`, `badge`, `dropdown-menu`. RISE: `RagBadge`, `BufferBadge` |
| Students · Cohorts & lists | §3.3 | Cohort and manual lists, member counts, light and Jisc-ready columns | `table`, `dialog`, `badge` |
| Students · Upload | §4.6.1 | Drop zone, column template (includes a consent_sms column), import history | `dialog`, `table`, `alert`, `progress`, `button` |
| Students · Linking | §4.6.2 | Duplicate pairs with a merge action (toast only in the mock) | `table`, `alert-dialog` |
| Students · Live connection | §6.2, scope open | Empty state. File upload is the path until a vendor exists | `empty` |
| Traffic lights | §4.7 | TEF versus league-table toggle, optional overall switch, four count cards, sortable table: graduate, course, TEF light, uni light, timing, reason, suggested next action, adviser | `toggle`, `switch`, `table`, `badge`, `sheet`. RISE: `LensChips`, `RagBadge`, `BufferBadge`, `MethodologySheet` |
| Goals | no dedicated section; nearest is §5.1 and §5.10 (not v1) | Org mission, Jisc-ready funnel, objectives table with a light against a target. Copy says these are not official TEF grades | `table`, `progress`, `card`, `badge`. RISE: `Funnel` |
| Campaigns | §4.9 | List or month calendar. Shortcut strip, part-way banner, filters, expandable rows into the builder and the report. Create drawer and export dialog stay | `table`, `badge`, `progress`, `dialog`, `button` |
| Builder · Setup guide | §4.10, §4.9.1 | Six steps with a progress ring, links into the other builder tabs | `card`, `progress`, `button` |
| Builder · Goals | §4.10 | Objectives ticked for this campaign, completion and Jisc-ready targets | `checkbox`, `card` |
| Builder · Flow | §4.10, §7.5 | Question-flow canvas or campaign journey (invite, delay, split, phone queue). Palette drag is disabled in the mock | `tabs`, `scroll-area`, `card`, `sheet`. RISE: `FlowCanvas` |
| Builder · Survey logic | §4.10, Appendix A | Question list, wording, branching. Mock copy says 46 questions, about 16 asked | `scroll-area`, `textarea`, `badge` |
| Builder · Schedule | §5.3, §5.6 | Timeline lanes by audience and day | `card`, `chart` |
| Builder · Preview & test | §4.11, §4.15 | Persona picker, WhatsApp and hosted-page preview, branch trace, send-demo dialog (allowlist only) | `tabs`, `select`, `dialog`. RISE: `PhonePreview` |
| Builder · Review | §4.9.1, §5.7 | Score out of 100, checks for consent, WhatsApp, SMS, survey, timing, accessibility. Submit for approval | `card`, `progress`, `dialog`, `alert`. RISE: `ConfirmSendDialog` |
| Builder · Versions | §5.7 | Version table. Compare is a toast in the mock | `table`, `badge` |
| Campaign report | §4.4 | One report, campaign chosen in the UI. Tabs: summary, people and progress, results, view responses, final report (draft narrative) | `stat-card`, `chart`, `table`, `tabs`, `badge`. RISE: `Funnel`, `TargetProgress`, `OutcomeMix` |
| Careers · Overview | §4.12.1 | My cases, callbacks, inbox replies, automated reminders, today's agenda, team caseload bars, scheduled actions | `stat-card`, `table`, `card`, `badge` |
| Careers · Caseload | §4.12.2, §4.12.3 | Owner chips (me / team / unassigned), sortable table. Unassigned is the brief's team queue | `table`, `toggle-group`, `dropdown-menu`, `avatar` |
| Careers · Phone assist | §4.12.6 | Queue, remaining survey questions, handoff, outcome buttons | `scroll-area`, `form`, `radio-group`, `card`. RISE: `RagBadge` |
| Careers · Outreach | §4.12.5 | Audience, channel (WhatsApp, SMS, email), phone preview, send confirmation with exclusions | `tabs`, `textarea`, `dialog`. RISE: `PhonePreview`, `ConfirmSendDialog` |
| Careers · Workload flow | §4.12.4 | Rule canvas, test a graduate, save or discard. First match, one path | `card`, `sheet`. RISE: `AllocationCanvas` |
| Careers · Team analytics | §4.12.7 | Activity by adviser. Label it workload, not a score. No leaderboard | `chart`, `table`, `badge` |
| Inbox | no archive screen; replies live in §4.8 and §6.3 | Three panes at scale: queue, thread, graduate side card. Scheduler view. Channel filter includes SMS. WhatsApp 24-hour window is shown | `resizable`, `scroll-area`, `tabs`, `avatar`, `badge`, `textarea` |
| Hosted page (admin) | §4.13.4, §4.15 | Logo, colours, contrast check, font, copy, domain status, welcome / question / thank-you preview, publish dialog | `form`, `input`, `tabs`, `badge`, `dialog`. RISE: `PhonePreview` |
| Graduate record | §4.8 | What's-next card, scheduled actions, path to Jisc-ready. Tabs: details, responses, survey progress, messages, audit. Header can compose WhatsApp, SMS, email, or call | `tabs`, `card`, `badge`, `dialog`, `textarea`. RISE: `JourneyTimeline`, `AuditList`, `RagBadge`, `BufferBadge`, `AssistantDock` |
| Notifications | §4.0, §3.6 | Filter chips and a list (light moves, assignments, timing, imports, lock). Mark read | `scroll-area`, `badge`, `button` |
| Support | §4.0 tickets | Guide cards (toast only in the mock) and a ticket table | `card`, `table`, `input`, `empty` |
| Settings · Institution | §4.13.1 | Name, UKPRN, careers branding. Save is a toast in the mock | `form`, `input`, `card` |
| Settings · Users & roles | §4.13.2, §8.3 | 90-day lock called out, user table, invite and unlock (toast in the mock) | `table`, `badge`, `dialog`, `alert` |
| Settings · Cohorts & timing | §4.13.3, §5.3 | W, B, L, C and a plain-English formula | `form`, `table`, `alert` |
| Settings · Branding & domain | §4.13.4, §6.5 | DNS steps, brand swatches | `form`, `badge`, `card` |
| Settings · Security & SSO | §4.13.5, §8.2 | SAML fields. "Turn on SSO" is disabled in the mock | `form`, `input`, `switch`, `alert` |
| Settings · Data & GDPR | §4.13.6, §8.5 | Retention, subject-access row, consent | `table`, `switch`, `alert` |
| Settings · Audit | §4.13.7, §8.7 | 24-hour chart, filters, event feed, event-detail dialog. Append-only | `chart`, `table`, `select`, `dialog`, `badge` |
| Billing · Overview | §4.14.1, §5.12 | Plan card. v2 shows "RISE HE Standard" and £20,000. That figure is example data, not a price | `card`, `progress`, `badge` |
| Billing · Invoices | §4.14.2 | Invoice table. PDF download is a toast in the mock | `table`, `badge` |
| Billing · Preferences | §4.14.3 | Billing contact, PO, VAT. Save is a toast | `form`, `input`, `switch` |
| Account (user menu, not the sidebar) | §4.1 | Profile, security (SSO, MFA, sessions), notification matrix, preferences (landing page, timezone, motion, restart tour) | `form`, `switch`, `avatar`, `tabs` |
| Login, MFA, invite, locked account | §4.16 | Not drawn in v2. Sign-out is a dialog that stays signed in. Use the kit split login | `04-ready-to-use/login-page.tsx`, `login-form.tsx`, `input-otp`, `alert` |
| Student survey `/r/[token]` | §4.15, Appendix A | Admin preview only, inside Hosted page and the builder. The real page is mobile-first, one question per screen, opaque token | RISE page, not the admin shell. `button`, `progress`, `radio-group` |
| Operator console | §1.5, §11A.4 | Not in v2. After the university portal | later `app/(operator)` |

**Modals and overlays in v2 (all of them toast or "nothing was sent" in the mock).** Welcome; MFA on/off; sign out; keyboard shortcuts; send now; create campaign; export campaigns; campaign summarise; add inbox action; add to list; import template; publish hosted page (blocked if contrast fails); call back; compose WhatsApp / SMS / email; audit event; outreach send; demo send; submit for approval. Production uses `alert-dialog` for every send, publish, approve, deactivate, unlock, and export that contains personal data.

**v2 states that are toast-only or empty, and must not ship that way.** Live connection (empty, correct). Upload picker, exports, support guides, SSO enable, builder undo/redo, palette drag, version compare, and sign-out. Production needs the brief's loading skeletons, empty states with a next action, and an error alert with a correlation id.

---

## c. Conflicts

Each line is one disagreement. The recommendation is what we will build, after the decisions above.

1. **Which file is the visual source of truth.** Brief §0.1 names the 41-screen archive. The rules and `docs/DECISIONS.md` name `portal-v2.html`. Recommendation: keep portal-v2, and correct §0.1 when the brief is next edited.
2. **Sidebar.** Brief: Dashboard, Reports, Profiles, Traffic lights, Campaigns, Careers, Settings, Billing. v2 adds Home, Analytics, Students, Goals, Inbox, Hosted page, Notifications and Support, and renames the others. Decision: build the v2 navigation from a config array. Aliases: `dashboard` → `home`, `reports` → `analytics`, `profiles` → `students`, `lights` → `traffic-lights`, `settings` → `settings`.
3. **Assistant dock.** Brief: always visible, 340px. v2: hidden until Ask RISE, then expandable. Recommendation: follow v2. The dock still exists on every page, including the graduate record, where it opens with that graduate's context.
4. **Rail.** Brief: fixed 180px. v2: icon rail that collapses, with groups that expand. Recommendation: follow v2. Active item uses the sidebar accent. Items the role cannot access are hidden; hiding is not the permission check.
5. **SMS.** Brief §6.3: SMS is not a channel. v2 uses SMS in outreach, inbox, deliverability, graduate consent, the import template, support copy, and the plan description. Decision: omnichannel, controlled by the university, WhatsApp first. SMS ships only as a channel a tenant can enable. Default off until they turn it on. An opt-out on one channel is never bypassed by sending on another.
6. **Demo tenant.** Brief: fictional Northbridge (Dr R. Patel) plus a second Bucks-branded demo. v2: one Bucks workspace, user Euan M. Decision: one Bucks workspace, signed in as Euan, matching v2. The on-screen line "Example data — not Buckinghamshire New University performance" still shows. Permission to use the Bucks logo outside this demo is still open.
7. **Cohort story.** Brief seed: 2026 graduates, about 1,840 records, official window December 2026. v2: Class of 2025, 1,800 students, Jisc window 1 April 2027. Decision on identity does not settle the numbers. Recommendation: render the v2 layout, compute the figures, and do not hard-code either set. The window date has to be chosen before the timing engine (see open questions). Do not copy the archive's inconsistent 1,000 versus 1,840.
8. **Home.** Brief: analyst KPI dashboard, greeting, eight stat cards, needs-attention, recent audit, funnel, subject table. v2: Ask RISE hero first, then lights, checklist, pick-up cards, then the charts. Recommendation: v2 layout. Metric definitions, numerator ÷ denominator, as-of time, and the proxy caption come from the brief.
9. **Reports versus Analytics.** Brief Reports is a campaign-progress hub. v2 Analytics is dashboards, metrics, benchmarks, deliverability and custom reports. Recommendation: the brief's campaign table and definitions sit on Analytics · Dashboards. Metrics and benchmarks are the production form of §5.1.
10. **Profiles versus Students.** Brief columns include activity and answered-via. v2 columns are progress, TEF and uni lights, timing, next action, adviser. Recommendation: v2 columns. Buffer sits beside the lights and is never merged into them. Answer origin stays available on the graduate record and as a filter.
11. **Traffic-light names.** Brief lenses: Overall, TEF, League-table. v2: a TEF versus league toggle, columns "TEF light" and "Uni light", overall as a switch. Recommendation: keep all three lenses and the overall switch (Settings can hide overall). The visible name "Uni light" versus "League-table lens" is still open.
12. **Careers sub-pages.** Brief: Overview, Team queue, My caseload, Allocation flow. v2: Overview, Caseload, Phone assist, Outreach, Workload flow, Team analytics, plus Inbox in the main nav. Recommendation: v2. Unassigned work is a caseload filter, which is the team queue. Phone assist, outreach and team analytics are brief sections that the archive never drew.
13. **Graduate tabs.** Brief: Overview, Responses, Journey, Audit, on one scrolling page in the archive. v2: Details, Responses, Survey progress, Messages, Audit, plus a what's-next card and a Jisc-ready path. Recommendation: v2 tabs. Journey events and the audit feed from the brief sit inside Survey progress and Audit.
14. **WhatsApp preview.** Brief: its own screen. v2: a tab on the builder. Recommendation: no separate route. Preview stays on the builder, with email and hosted-page preview beside it.
15. **Campaign reports.** Archive: four hashes, one per campaign. v2: one report route. Recommendation: one route, `/campaigns/[id]/report`.
16. **Graduate URLs.** Archive: 24 hashes, and a survey link that contains the student id. Brief: one record route, opaque survey token of at least 128 bits, stored hashed. Recommendation: follow the brief. v2 already uses one `#graduate` route.
17. **Survey length.** Archive copy says 7 of 7 questions and "question 2 of 9". The catalogue has 46 nodes and six activity options. v2 copy says 46 questions, about 16 asked. Recommendation: the engine is Appendix A. Progress is answered ÷ applicable, not 7 of 7.
18. **90-day lock.** The archive draws it as a switch. The brief says it cannot be turned off. Recommendation: show it as on, with no off switch, and a short explanation. Unlock stays an audited admin action.
19. **Billing amounts.** Archive invoice £9,600. v2 plan £20,000 and a 1,501–3,000 band. Brief §5.12: working assumptions only, including £20,000 in year one. Recommendation: plans are database rows, labelled example. Neither number is hard-coded as the contract price. Allowance and provider actuals are never added together.
20. **Colour.** Workspace rules: Pulse OKLCH only, no new hex. v2 sets `--primary` to `#0a2246` and `--teal` to `#278d92`, and uses many other hex values for charts, pills and gradients. The kit primary is `oklch(0.38 0.08 255)`, a different navy. Recommendation: keep the kit OKLCH scale, and add two named brand tokens for the v2 navy and teal. Components use those tokens. Do not copy the rest of v2's raw hex.
21. **Type.** Brief leaves Geist (the kit) versus Inter (the archive) open. Recommendation: Geist and Geist Mono, as the kit specifies. Confirm before P0 locks the layout font.
22. **Home user.** Brief seed user is Dr R. Patel, Head of Graduate Outcomes. v2 is Euan. Decision: the demo signs in as Euan. The other example staff (data, careers, billing, locked user) can still exist as synthetic accounts so the roles can be shown.
23. **Getting started and tours.** Brief: a checklist is a design addition. v2: checklist plus a multi-stop tour. Recommendation: checklist ships with the first usable home. Tours can wait until after the scaffold.
24. **AI behaviour.** v2 answers are canned. Brief: grounded answers with citations, drafts only, no send or RAG change without a confirmation card, and a deterministic fallback until a DPIA allows a model. Recommendation: follow the brief. The dock's chrome follows v2.

---

## d. Gaps

**In the brief, with no finished v2 screen**

- Login, MFA, invitation accept, forgot password, locked-account page (§4.16). Use the Pulse split login.
- The real student survey at `/r/[token]` (§4.15). v2 only previews it.
- Operator console: prospect, agreement, subdomain, logo approval (§1.5, §11A.4).
- Live student-records connection (§6.2). v2's empty state is the right v1 stand-in.
- Finance forecast calculator and the internal income-versus-outgoings view (§11A.3, §6.8). University users never see RISE margin.
- Second survey template, "2026 HE", beside "2026 HE Version 2" (§11A.1). v2 shows one template.
- Salary annualisation hint and the phone-mode calculator (§11A.1).
- Board-ready export of an AI summary (§11A.5). v2's campaign "final report" is the visual starting point.
- Subject-access and erasure tools are a settings row in v2, not a workflow (§8.5).

**In v2, with no matching brief screen**

- Goals as its own nav item. Build it, because the navigation decision includes it. Targets are tenant settings, not official TEF results, and §5.10 evaluation stays out of v1.
- Inbox as its own nav item. Build it. It is where replies and the WhatsApp window live. The brief had that behaviour on the graduate record and in careers outreach.
- Notifications, Support, and Account. The brief lists them as placements, not as drawn screens. Build them to the v2 layout.
- Guided tours. Not required for the scaffold.
- Custom report builder. Useful, not in the v1 acceptance list. Shell the tab; do not block the demo on it.
- SMS controls. Now in scope only as a tenant-enabled channel (decision above), which the brief had excluded.

**Archive screens that v2 folded in**

- `#wapreview` → builder preview.
- `#rep-c1` … `#rep-c4` → one campaign report.
- `#r-G2026-0001` … `#0024` → one graduate route.
- `#queue`, `#caseload`, `#alloc` → careers tabs.
- Settings and billing sub-panels were already one screen in the archive; v2 keeps them as sub-pages. That matches the brief.

---

## e. Proposed stack and repo shape for P0

Chosen on 15 Nov, with the reasons from brief §2. Items still marked recommendation are not chosen yet.

| Layer | Choice | Why |
|---|---|---|
| App | Next.js App Router and React | Chosen. The Pulse kit is a Next.js kit. Use the kit's generation: Next 16, React 19, TypeScript strict. |
| UI | Tailwind CSS v4, shadcn New York, Radix, lucide, copied from `docs/pulse-ui-kit` | Required for the look. Kit packages are listed in `DEPENDENCIES.md`. Charts: `recharts`. Forms: `react-hook-form` and `zod`. |
| Database | PostgreSQL, row-level security on | Required, not optional. Every tenant row has `tenant_id`. The app sets `app.tenant_id` per transaction. |
| ORM | Drizzle | Chosen. The tenant session variable has to be visible on every query. Migrations live in the repo. |
| Host | Plesk | Chosen. Same pattern as Pulse: one Node project, many subdomains. Plesk is the production host. P0 itself runs on a laptop. |
| Auth | not chosen | Recommendation: Better Auth, self-hosted on the same server, email and password, TOTP, and per-tenant SAML/OIDC in P4. An IdP "admin" claim never grants a RISE role. Decide before P1. |
| Jobs | not in P0 | Recommendation: pg-boss from P1, in a second Node process. Plesk cron or a systemd unit supervises it. The web process does not run the queue. |
| Files | not in P0 | Logos and imports must survive a deploy. On Plesk, keep them outside the release directory, or in S3-compatible storage with tenant prefixes and signed URLs. |
| AI | adapter, off in P0 | Dock is a placeholder. Deterministic summaries first. No model sees personal data until the DPIA says so. |
| Messaging | adapters, off in P0 | Simulation sink only. WhatsApp first. Email, SMS and further channels sit behind one interface and a per-tenant switch. No provider is purchased by this review. |
| DNS | Cloudflare for platform names, later | Plesk receives the traffic. MVP may be a manual subdomain at contract signing. Root domain is an env var. |
| Tests | Vitest, Playwright, a cross-tenant suite | Playwright's P0 job is the shell at desktop width, tokens applied, no default purple theme. |

**How it runs on Plesk.** `next start` behind Plesk's reverse proxy, one app for every tenant. Tenant comes from the `Host` header: custom domain, else `{slug}.{PORTAL_ROOT_DOMAIN}`, else the marketing host. Unknown hosts are rejected. A hostname for tenant A never serves tenant B. Wildcard TLS and per-university survey domains are a later phase, not the scaffold. Postgres can sit on the VPS or on a managed UK/EU instance. That choice is open; row-level security is not.

**P0 folder shape** (brief §2.4, v2 route names). Empty states only. No schema yet.

```
app/
  (portal)/
    home/
    analytics/
    students/
    traffic-lights/
    goals/
    campaigns/
    campaigns/[id]/builder/
    campaigns/[id]/report/
    careers/
    inbox/
    hosted-page/
    graduates/[id]/
    notifications/
    support/
    settings/{institution,users,cohorts,branding,security,data,audit}/
    billing/{overview,invoices,preferences}/
    account/
  (survey)/r/[token]/          # placeholder until P2
  (auth)/login/                 # kit login, wired in P1
  api/webhooks/                 # empty until messaging exists
components/ui/                  # Pulse 02-components-ui
components/admin/               # Pulse 03-admin-patterns and the shell
components/rise/                # RagBadge, BufferBadge, LensChips, Funnel, AssistantDock, later FlowCanvas
lib/{auth,tenancy,rbac,audit,metrics,rag,timing,survey,messaging,ai,import,dns}
db/{schema,migrations,seed}     # P1
docs/{design,source,decisions}
tests/{unit,e2e,isolation}
```

P0 also copies `docs/pulse-ui-kit/00-design/globals.css` into `app/globals.css`, adds the two brand tokens, and records short ADRs for Drizzle, Plesk, and auth-still-open. Sidebar order is a config array.

**Environments.** `local`, then a synthetic demo on Plesk, then staging, then production. Sandbox tenants use simulation sinks. A static copy of portal-v2 may stay on Plesk as a sales demo. It is not the product.

---

## f. Phase checklist

Dates are brief §10 (Europe/London). Effort is one engineer, and it is an estimate, not a promise. The holiday gap 19 Dec–3 Jan is an assumption in the brief. Security, DPO and procurement gates override the dates. The next piece of work is P0 only. Scope after the scaffold is not cut here.

### P0 — Scaffold, 16–20 Nov 2026 (about 4 days)

Fits the week if auth and the database wait until P1.

- [ ] Next.js, React, TypeScript strict, Tailwind v4, Pulse kit copied in
- [ ] Shell: v2 navigation, RISE HE logo left, tenant logo right, Ask RISE dock as a placeholder
- [ ] Every sidebar route renders an empty state. Active item follows the route
- [ ] Brand tokens applied. No default purple theme
- [ ] CI: lint, typecheck, unit, one Playwright check of the shell
- [ ] ADR: Drizzle, Postgres RLS, Plesk. Auth left open on purpose
- [ ] Acceptance: shell matches v2 chrome at desktop width; logos come from tenant config; nav order is data, not hard-coded

### P1 — Foundations, 23 Nov–4 Dec (about 12–15 days against 10 working days)

Tight. The schema in brief §3 is large. Expect the last settings panels to slip a few days.

- [ ] Postgres schema and row-level security
- [ ] Tenant resolution from the host
- [ ] Local auth, MFA, invitations, roles, one RBAC layer
- [ ] Audit log on every settings change (before and after)
- [ ] Seed: Bucks demo tenant, synthetic, labelled
- [ ] Settings: Institution, Users & roles, Audit
- [ ] 90-day lock at the login gate and in a daily sweep. No off switch
- [ ] Acceptance: a second tenant cannot read the first, including exports and jobs. Last admin cannot be removed. A user at 90×24h is locked before a session is issued. Unlock is audited

### P2 — Data and survey, 7–18 Dec (about 18–22 days against 10 working days)

Will not all finish in the calendar unless the analyst charts move into P3. The holiday starts immediately after.

- [ ] Import wizard: upload, map, dry run, commit, rollback, reconcile
- [ ] Student linking. Never auto-merge on name alone
- [ ] Students table, filters, export
- [ ] Survey catalogue (2026 HE Version 2, 46 nodes) and `plan(ans)` branching
- [ ] Hosted survey `/r/[token]`, mobile first, autosave, resume
- [ ] Five answer origins. `UNKNOWN` rejected on new answers
- [ ] Metric, RAG and timing functions, unit tested
- [ ] Settings → Cohorts & timing, with a calculation preview
- [ ] Acceptance from brief §10 P2, including the G2026-0023 fixture once that rule is decided

### P3 — Demo slice, 4–15 Jan 2027 (full v2 quality is about 20–30 days; a scripted path is about 12–15)

Demo-ready target is Friday 15 Jan. Demos open Monday 18 Jan. How much of v2 is real by then is decided after P0. The brief's acceptance bar is every archive screen, computed numbers, proxy labels, buffer beside RAG, no send without confirmation, and the Bucks "not real performance" line.

- [ ] Home, Analytics dashboards, Students, Traffic lights
- [ ] Campaigns, builder preview, one campaign report
- [ ] Careers overview and caseload, one graduate record
- [ ] Billing overview from the database, labelled example
- [ ] Assistant v1: deterministic, cited, drafts only
- [ ] Remaining v2 tabs at least routed, even if still empty

### P4 — Production hardening, 18 Jan–12 Feb (about 20 days)

Feasible if every send stays in a sandbox sink until a university authorises a provider.

- [ ] SAML and OIDC, tested with a hostile IdP
- [ ] Custom survey domain and platform subdomains
- [ ] WhatsApp and email adapters in sandbox. SMS adapter behind the tenant switch
- [ ] Outreach composer, phone-assist queue, notifications, team analytics
- [ ] Cost ledger. Allowance and actuals never summed
- [ ] Retention, subject access, backups with a restore that someone watched
- [ ] Release gates in brief §8.5 signed, including HE review of the survey

### P5 — Ready to message, 15–26 Feb, live by 28 Feb (about 8 engineering days, plus the universities)

- [ ] Two client tenants, subdomain, branding, users
- [ ] Imports reconciled by the client. Consent and suppression loaded
- [ ] First campaign approved. First send only when that university says so
- [ ] Contract, DPA, PO, DPIA decision and training recorded in the audit log

### P6 — After launch, March 2027 onward (not estimated)

- [ ] Live student-records connection, if a vendor and a lawful basis exist
- [ ] Telephony, if it is still wanted
- [ ] Early-engagement evaluation (§5.10) and official GO matching, only if lawful
- [ ] Operator console beyond the P5 minimum

---

## g. Risks, and what is still open

**Risks**

- P2 and P3 are larger than the dates if every v2 tab is production-quality by 15 Jan. The scaffold comes first so that cut can be made with a real shell in front of us.
- A query that forgets the tenant session variable leaks another university's graduates. The isolation suite has to fail the build, not sit as a manual check.
- Plesk is one machine until it is scaled. Deploys, TLS, Postgres backups and the worker are operational work, not just app code. The disk persists across restarts, but a deploy that replaces the app folder will wipe files stored inside it.
- WhatsApp template approval and who owns the number can miss the February window even when the app is ready. SMS and email have their own sender setup, and they are off until the tenant enables them.
- The RAG rules are a demo heuristic. They need the university's HE owner to approve a version before live use. G2026-0023 is the known edge case.
- The survey wording is a reconstruction. It is not approved for live use (release gate 8). Stems for skills-use and future-plan fit are still blank in the source.
- Pricing on the v2 billing screen must not be copied in as fact. The £20,000 year-one figure is a working assumption.
- Using the Bucks logo in an external demo still needs permission. The in-repo demo is allowed to look like v2, with the example-data label.
- No real graduate data, no live send, and no purchased messaging account is authorised by the brief or by this review.

**Already decided (do not re-ask).** v2 navigation. Omnichannel with WhatsApp first, SMS when the tenant enables it. Next.js, React, Drizzle, Postgres, Plesk. One Bucks demo workspace, signed in as Euan, figures labelled example. Next step is the P0 scaffold.

**Still open, and not required to start P0.** Full list is `docs/OPEN-QUESTIONS.md`. The ones that will block a later phase:

- Auth library, before P1.
- Postgres on the Plesk server versus a managed UK/EU instance, and how the worker is supervised, before P1 deploy.
- Portal and survey root domains, before the first public subdomain.
- Cohort year, headcount and the Jisc window date used in the demo seed, before P2.
- RAG rules, the £27k flag, G2026-0023, and who codes occupation to SOC, before live lights.
- "Uni light" versus "League-table lens" as the on-screen name, before Traffic lights is built.
- Which channels exist in the catalogue besides WhatsApp, email, phone and SMS, and which role may enable one.
- Messaging provider, number ownership, and Meta template timings, before P4 sends even in sandbox.
- Bucks logo permission for demos outside this project.
- Font (Geist recommended), and whether the tenant colour tints the portal or only the hosted survey.
- Earnings as bands or as a number. Benchmark licensing. Perlos file schema. Lock scope (per membership or per person). Whether a billing contact can change the plan. Small-number suppression. How average completion time treats long pauses. Whether marketing is its own role.

---

## What this review implemented

Brief sections read: 0 through 11A, Appendices A, B and C. v2 screens inventoried: every final route and sub-tab listed in section b, plus the modals. Archive used only to see what v2 absorbed.

Not done, on purpose: no application scaffold, no edit to `docs/webportal-project.md`. §0.1 of the brief is still stale and should be corrected when a brief edit is requested.
