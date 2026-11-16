# Open questions

Seeded from brief section 11. Add new ones as they come up. Decisions from the 15 Nov review are in `docs/DECISIONS.md` and are not repeated here as open.

## Still open from the original seed

- [ ] What does "C4 number" mean (Phone field)?
- [ ] Traffic-light rule edge case (graduate G2026-0023) — HE lead to decide
- [ ] Meta WhatsApp template approval times (typical, worst case, expedite, bulk)
- [ ] Twilio UK number costs; can one Twilio account run every university's number?
- [ ] Missing reference screenshots: #05 Metrics, #06 Messages, #07 Billing
- [ ] Final pricing packaging (working assumption only; do not hard-code)
- [ ] Permission to use the Bucks logo in external demos (the in-repo demo is Bucks-branded and must say the figures are not real Bucks performance)

## From the 15 Nov review — blocks a later phase, not the P0 scaffold

### Before P1

- [ ] Auth library. Recommendation: Better Auth, self-hosted, email + password + TOTP, per-tenant SAML/OIDC in P4. An IdP admin claim never grants a RISE role.
- [ ] Postgres on the Plesk server, or a managed UK/EU instance?
- [ ] How is the background worker supervised on Plesk (systemd unit or cron)? Recommendation: a second Node process on pg-boss, not inside the web request.
- [ ] Where do logos and imports live so a deploy does not delete them (directory outside the release, or S3-compatible storage)?

### Before the first public subdomain

- [ ] Portal root domain and survey root domain (`PORTAL_ROOT_DOMAIN`, `SURVEY_ROOT_DOMAIN`). Is `risesurvey.com` owned? Do not assume a RISE `.ac.uk` name.
- [ ] Wildcard TLS on Plesk for `{slug}.{root}`, and how a university custom survey domain is verified (TXT, then CNAME).

### Before P2 seed and the timing engine

- [ ] Demo cohort story. v2 shows Class of 2025, 1,800 students, Jisc window 1 Apr 2027. The brief seed is 2026 graduates, about 1,840 records, window December 2026. Identity is already Bucks. The numbers and the window date are not.
- [ ] Defaults for buffer months B, lead time L, campaign length C, and the at-risk runway. "3–6 months" is an example range, not a locked default.
- [ ] Official Jisc source used to verify each graduate's window date W.

### Before Traffic lights and live RAG

- [x] On-screen name: **League table light** (16 Nov 2026). The stored lens value stays `uni`, and the function stays `uniLight`. TEF, League table, and optional overall all stay.
- [ ] RAG thresholds, including the illustrative £27k earnings flag, approved and versioned by the HE owner.
- [ ] Who codes job title to SOC (manual, assisted, or AI-suggested with a human confirm)? `qualReq` alone does not prove skill level.
- [ ] Earnings: salary bands labelled as an estimate, or an approved numeric salary field?
- [ ] Which OfS / Jisc / HESA / CUG releases are licensed to show in the app?

### Before messaging, even in sandbox

- [ ] WhatsApp, email and SMS providers. Twilio is researched, not selected. No purchase is authorised.
- [ ] Who owns each university's WhatsApp number (the university's existing number, a new number, or a disposable number)? Profile picture per university is still open.
- [ ] Channel catalogue beyond WhatsApp, email, phone and SMS. Which role may enable a channel for a tenant? WhatsApp stays the priority. Default for SMS is off until the tenant enables it.
- [ ] JIT versus SCIM for SSO provisioning.
- [ ] Telephony in v1, or manual call logging and `tel:` links only? Brief default is manual.

### Before billing and GDPR go live

- [ ] Can the billing role change the plan, or only view it? Can the data team see own-tenant cost per completion?
- [ ] 90-day lock: per tenant membership, or per global identity when a person belongs to two universities? Recommendation in the brief: per membership.
- [ ] Post-unlock window (brief suggests 72 hours, then relock if they do not sign in). Invitation expiry default (brief suggests 7 days).
- [ ] Perlos / Purlos vendor name, export schema and sample files. Live student-records connection scope. (See also OQ-MO-4: "Purlos" was heard on the 15 Nov call with Mo for Euan's own Twilio platform, probably Pulse.)
- [ ] Small-number suppression threshold (brief suggests n<10 shows "n<10").
- [ ] Average completion time: exclude pauses longer than 24 hours, or use first answer to last answer as the mock does?
- [ ] Is "Marketing" its own role (campaigns, no RAG override), or is that the data-team role with a different label?
- [ ] Font: Geist (Pulse kit, recommended) or Inter (older mockup)?
- [ ] Does the tenant brand colour tint the staff portal, or only the hosted survey? Recommendation: survey only. Portal stays RISE navy.
- [ ] Lawful basis and timetable for individual Graduate Outcomes matching (§5.10). Not in v1.

## From the call with Mo, 15 Nov 2026 (recording)

Source for each item: Call with Mo, 15 Nov 2026 (recording).

- [ ] **OQ-MO-1 (Euan):** the colour and rating rules (red, bronze, silver, etc.) for each indicator, the subject master rows and subsets, and how "students for next benchmark" maps to the next rating. The brief invents none; the UI shows "Rating rules pending" until they are supplied.
- [ ] **OQ-MO-2 (Euan):** share the Loom "Designing Traffic Light Views for Student Reviews" (link or notes) and the text feedback. The Loom has not been reviewed.
- [ ] **OQ-MO-3 (Mo, review with Euan):** mock-ups of the Overall bubbles, the Subject master rows and the Objectives step, for review later in the week of 16 Nov 2026.
- [ ] **OQ-MO-4 (Euan):** the platform heard as "Purlos" on the recording, probably Euan's Pulse project. Euan to show Mo how it uses Twilio. Don't confuse it with the purlos.com vendor or the "Perlos/Purlos" import source.
- [ ] **OQ-MO-5 (Euan with Mo): timeline conflict.** The call targets launch at the end of January 2027 with university conversations in February. The existing plan has outreach from early January, demos from 18 Jan and two clients live by end of February. Decide which wins. Mo confirms the timeline after scaffolding. The Twilio WhatsApp integration complexity is the main risk.
- [ ] **OQ-MO-6:** Domicile code list (HESA codes or UK/EU/international); the detailed course-level list; whether HESA SID/HUSID is mandatory for every client.
- [ ] **OQ-MO-7:** route for the Overall and Subject tabs (Analytics → Benchmarks recommended), and whether Home shows compact bubbles.

## Resolved on 15 Nov 2026

Recorded in `docs/DECISIONS.md`. Left here so they are not asked again.

- [x] Navigation follows portal-v2, with the brief's old names as aliases.
- [x] Channels are omnichannel and controlled by the university. WhatsApp is the priority. SMS is allowed when the tenant enables it.
- [x] Stack: Next.js and React, Drizzle, PostgreSQL with row-level security, hosted on Plesk.
- [x] Demo workspace matches portal-v2: one Bucks tenant, signed in as Euan, figures labelled as example data.
- [x] Next build is the P0 scaffold. Later phase cuts wait until that exists.
- [x] After the scaffold, portal changes come before users and roles (P1a, then P1b). Source: Call with Mo, 15 Nov 2026 (recording).
