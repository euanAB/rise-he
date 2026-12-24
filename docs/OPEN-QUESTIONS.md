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
- [x] **OQ-MO-2 (Euan):** share the Loom "Designing Traffic Light Views for Student Reviews" (link or notes) and the text feedback. The Loom has not been reviewed. Loom captions read 22 Dec 2026. The video picture itself has not been seen.
- [ ] **OQ-MO-3 (Mo, review with Euan):** mock-ups of the Overall bubbles, the Subject master rows and the Objectives step, for review later in the week of 16 Nov 2026.
- [ ] **OQ-MO-4 (Euan):** the platform heard as "Purlos" on the recording, probably Euan's Pulse project. Euan to show Mo how it uses Twilio. Don't confuse it with the purlos.com vendor or the "Perlos/Purlos" import source.
- [ ] **OQ-MO-5 (Euan with Mo): timeline conflict.** The call targets launch at the end of January 2027 with university conversations in February. The existing plan has outreach from early January, demos from 18 Jan and two clients live by end of February. Decide which wins. Mo confirms the timeline after scaffolding. The Twilio WhatsApp integration complexity is the main risk.
- [ ] **OQ-MO-6:** Domicile code list (HESA codes or UK/EU/international); the detailed course-level list; whether HESA SID/HUSID is mandatory for every client.
- [x] **OQ-MO-7:** route for the Overall and Subject tabs (Analytics → Benchmarks recommended), and whether Home shows compact bubbles. Resolved 22 Dec 2026: Analytics has Overview and Subject and demographic tabs. Home has no bubbles.

## From the 20 Dec campaign builder review

- [ ] Setup guide Name and audience can save several lists, with a unique count. Goals still offers all stored graduates, or one list or cohort. If those two controls should become the same audience picker, that is a later decision. Until then, Goals shows a saved multi-list unique count and does not drop those lists unless the Goals choice is changed.

## From the 20 Dec Flow Survey platform split

- [ ] Exact example channel rates for hosted page, WhatsApp, email and SMS. The builder shows a labelled min and max for the selected audience. The pence stay example planning figures until a rate card is agreed.
- [ ] Whether a Flow Survey Goals audience and a Campaign path audience should share one picker. Until then, Flow Survey Goals keeps the 13 Dec one-list choice, and Campaign paths can send to one list or several.
- [ ] Whether Campaign Schedule after Approve is a simulated schedule only in the demo, or a later production send queue. The demo stays simulated. Nothing sends except the existing allowlisted path.

## From the 20 Dec Version 3 Flow Survey builder

- [ ] Salary "Prefer not to say" on the Hosted Page. Version 3 does not add it. HE review decides.
- [ ] Self-employed income wording. Version 3 asks "What is your estimated annual income from employment?" The builder keeps that wording until HE review changes it.
- [ ] `activityNoun` wording per pathway for Reflection. The Version 3 paste uses "my current work".
- [ ] Meaning of the two green nodes on the Version 3 Miro board, likely support or triage.
- [ ] University-specific customisation: replace BNU, `careers@bnu.ac.uk` and the Bucks careers URL with tenant tokens.
- [ ] Whether SMS replies are in scope for launch.
- [ ] Whether a completed session can be reopened to update answers.
- [ ] Student Hub stays on the Version 2 demo. Portal graduate records still walk the Version 2 `plan()` for stored example answers, because those answers use 6 activity values. The Flow Survey builder uses Version 3. Remapping stored answers is a later pass.
- [ ] Completion-rate baselines and the remake spec's four-mode canvas are out of this pass.

## From the 21 Dec Zoho Survey builder walk

- [ ] Zoho preview shows every question on the open page. RISE Pages shows one open page for the analyst, and the graduate still gets one question per screen. Confirm this split with HE review before production.
- [ ] Zoho Insert Variable on the walked account offered Javascript Snippet and Collector Name. RISE piping uses `{first_name}`, `{course_name}`, `{university_short}`, `{activity}` and earlier answers. Confirm the full token list for production.
- [ ] Zoho Page Skip can send a respondent to Survey End Page or Disqualification Page. RISE has no disqualification page. Confirm that a skipped pathway still ends at Closing.
- [ ] Whether analysts may add extra pages beyond the ten Version 3 pages, or only edit those ten. The demo allows add, rename, clone, reorder and delete. A live survey still needs Review before go live.
- [ ] SMS question preview is shown even when SMS is off for the university. Confirm whether that preview should stay visible with an off label, or hide until SMS is switched on.

## From the 21 Dec question builder redesign

- [ ] Pages is folded into the question list as section header cards (decisions of 21 Dec). Is that acceptable, or does anyone need the Zoho-style page view back as its own tab?
- [ ] Survey logic can still edit wording and duplicates the question editor. Should it become read-only (the readable list for HE review), with editing only in Flow?
- [ ] Self-employed title is a regulation question, but Appendix A does not say which indicator it feeds. Settings shows no indicator for it yet. Should it feed the progression proxy like Job title?
- [ ] Questions that feed no indicator show "Feeds: Graduate record and careers follow-up" under Settings. Is that wording right for careers staff?
- [ ] Changing a question's type keeps only the first answer's next question (a branching question becomes one route). Is that acceptable, or should the builder ask first, as it does when turning off "Go to a question based on the answer"?
- [ ] The section list on the left lists sections only, not questions, and there is no question search now (the browser's find works, since every question is on the page). Do analysts need a question search back?
- [x] The builder top bar holds the cost chip and eight actions. At 1440px wide they overlap the survey name. Which actions can move into a menu? Resolved 21 Dec: outlined actions fold into More when space runs out; the navy action stays (see DECISIONS).

## Resolved on 15 Nov 2026

Recorded in `docs/DECISIONS.md`. Left here so they are not asked again.

- [x] Navigation follows portal-v2, with the brief's old names as aliases.
- [x] Channels are omnichannel and controlled by the university. WhatsApp is the priority. SMS is allowed when the tenant enables it.
- [x] Stack: Next.js and React, Drizzle, PostgreSQL with row-level security, hosted on Plesk.
- [x] Demo workspace matches portal-v2: one Bucks tenant, signed in as Euan, figures labelled as example data.
- [x] Next build is the P0 scaffold. Later phase cuts wait until that exists.
- [x] After the scaffold, portal changes come before users and roles (P1a, then P1b). Source: Call with Mo, 15 Nov 2026 (recording).

## From the 20 Dec Student Hub design

- [ ] Does the Student Hub become part of the product (a new brief section next to §4.15), and on which host? The per-student survey link is an opaque token for one Flow Survey. A hub that lists every survey and holds messages needs a sign-in or a longer-lived token. Decide the sign-in model before it is built.
- [ ] Keep Home as the fifth bottom-bar place, or use only the four named places (Account, My tasks, Careers Hub, Messages)?
- [ ] Hub messages: do they land in the portal Inbox for the assigned adviser? Is an automatic acknowledgement wanted, and with what reply time?
- [ ] When a graduate changes their own email, mobile or WhatsApp number in the hub, does it update the graduate record at once (with an audit entry), or wait for careers to approve it?
- [ ] Can graduates skip non-regulation free-text questions? And is the student-side hourly pay calculator acceptable to the HE reviewer?
- [ ] Which course fields may the hub show a graduate (the demo shows course, school and month finished, and no student number)?
- [ ] Careers Hub scope and timing: jobs, appointments, events and CV feedback are shown as "coming soon" only.
- [ ] Personal email: what consent wording and lawful basis cover keeping in touch after graduation, and how long is the address kept? Which service sends the confirmation code?
- [ ] Where does each university's student email closing date come from? The demo shows 31 January 2027 as an example.
- [ ] Does the real Inbox carry voice notes, files, photos and stickers from the hub? If so, what are the size limits, virus scanning and retention rules, and are voice notes transcribed (by which service)?
- [ ] Should graduates see read ticks and the adviser's "online" and "typing" status? Staff may not want that shown.
- [ ] Is a 2-second wait right for every question, including long ones and for screen reader users? The HE reviewer should also confirm that asking a single regulation question on Home, outside the full survey flow, is acceptable.

### From the 21 Dec Branded page preview

- [ ] Should the Student Hub preview link need a sign-in or a signed, expiring token on live sites? Today anyone with the link sees the example data, and answers stay in their own browser.
- [ ] Should the preview link carry unpublished brand changes (draft v4)? Today the link shows the published brand, and drafts show only inside the portal.
- [ ] Will the real hosted survey link (`/r/[token]`) open the Student Hub, or keep a plain survey page with the hub one tap away?
- [ ] Logo upload and the tenant's name, team and email in the hub still come from example data, not from the Branded page.

## From the 22 Dec 2026 meeting

- [ ] TEF cut-offs for Requires improvement, Bronze, Silver and Gold, per indicator and overall (OQ-MO-1). Ratings and "students needed to reach silver" stay blank until then.
- [ ] Which CAH2 sector benchmarks to use, for TEF and for league tables, and whether we may display them. No league-table benchmark is shown yet.
- [ ] Mohammed: is the TEF / league-table question split right?
- [ ] Should earnings count in the TEF light? It is shown by default and can be switched off. The overall light does not change when it is off.
- [ ] Is "Outreach" the right name? Careers also has a page called Outreach.
- [ ] Hub sign-up: is a code to the mobile on record enough to prove identity? Needs a security review of link expiry, attempt limits and what happens when the number is wrong.
- [ ] Which universities will send gender, age, ethnicity and IMD, and what lawful basis covers using them?
- [ ] The Teams images for the Overview and subject table were not in the folder. Those two screens follow the written notes, so compare them when the images are found.
- [ ] The rest of item C30 in the meeting notes was not supplied.
- [ ] Is a 95% likely range (Wilson interval) the right way to flag results that could be chance? HE lead to confirm.
- [ ] Who may see comparisons by gender, age and ethnicity, and who may export student records?
- [ ] How long should a personal link stay valid, and how many wrong codes before it locks? The prototype never expires the link and stops after 5 wrong tries.
- [ ] How long after graduation may a student keep signing in, and what happens to the account after that?
- [ ] What must staff check before changing a student's mobile or email, or making a new link? The prototype asks for three matching details. Needs a security review.
- [ ] What is the most reminders a university may send, and does the lawful basis cover High push (6 reminders and a call)? DPO to confirm.
- [ ] Are the example reminder gaps right? Light, Standard and High push were set without data on what works.
- [x] Should part-finished example students follow the light rule? Yes (Euan, 22 Dec 2026). They count in lists of people to help, not in percentages.
- [ ] Who may change reminder settings, publish the student portal and move another adviser's work? The prototype lets everyone. The live system must check roles on the server and log each change.
- [ ] Where do lists, reminder settings, drafts, adviser hours and portal versions live? In the prototype they are saved in one browser only. The live system needs tenant-scoped tables with RLS.
- [ ] Who may use "Preview as" and download a full record? It shows one student's personal data, so it needs a role check and an audit entry. DPO to confirm.
- [ ] Can the live system tell that someone opened a message but did not start? Email opens are unreliable and some WhatsApp users hide read receipts, so rules based on opens need testing.
- [ ] Heat map with age, gender or ethnicity: hiding counts under 10 still leaves row and column totals, so a hidden number could sometimes be worked out. DPO to agree the rule (round totals, or hide a second cell) before live data.

### From the commercial review, 22 Dec 2026

- [ ] OQ-MO-1: Euan decided on 22 Dec 2026 to keep the single estimated rating off. Look again when OfS publishes its final rules (expected spring 2027). The proposal gives no exact share for "consistent across subjects". The code uses 20% of students as a guess.
- [ ] What is the current HESA contact details file layout, its deadline, and any response targets? HESA pages could not be read.
- [ ] What is the support date for each student, and who sets it (for example, days after a red light)?
- [ ] Which system holds the "living in the UK" field, disability and deprivation data, and is there a lawful basis to use them here?
- [ ] Should check-ins stop by themselves once a person's official survey opens?
- [ ] How does the team record that someone does not want the official survey, and who tells HESA?

### From reminder rules, rewards, benchmarks and referrals, 22 Dec 2026

- [ ] Who may change benchmarks: university admins only, or analysts too?
- [ ] Does HESA or the OfS allow rewards near the official Graduate Outcomes survey? The portal says a reward is for the university's own check-in only. This was not checked with HESA.
- [ ] Who buys and sends rewards, and should a voucher supplier be connected? Is there a tax or student finance effect?
- [ ] Who approves prize draw rules, and how long are winner records kept?
- [ ] What are the real message prices for each channel? The cost range uses example prices from 9 Nov 2026.
- [ ] How should a referral reach the service: a shared inbox, a form, or a login for that team?
- [ ] Can each channel report "opened" reliably? Email opens are often blocked or counted by mistake, so rules based on opening need a fallback.

## From the 24 Dec 2026 meeting

- [ ] OQ-MO-1: final cut-offs for Gold, Silver, Bronze and Requires improvement, for each indicator and overall. The current ones are provisional.
- [ ] Mohammed to supply the exact TEF caveat wording. The current text is a draft.
- [ ] Slider defaults: every 4 days up to 4, or once a week up to 4?
- [ ] Should low life satisfaction have its own flag? It used to make a light red. Now it only shows on the profile.
- [ ] Is it right that use of skills decides alone for self-employed graduates and volunteers, who are not asked the progression question?
- [ ] Default surveys: the check-in was described as about 15 questions and the short one as 7 or 8. The bank holds 48 and 8, though nobody is asked all 48. Which questions should go?
- [x] Can the reward message be edited freely, including its numbers? Yes. The university writes the reward line, and we warn if typed numbers do not match the reward (24 Dec 2026).
- [ ] Which details must a reward message contain by law or university policy?
- [ ] Who supplies vouchers (Amazon, One4all, other), and how would RISE HE bill for them?
- [ ] Does the budget include reward money? The portal keeps them apart.
- [ ] Partner model: is teaching institution enough, or does a partner need its own login and view? What should it be called?
- [ ] Benchmarks for demographic groups and partners. Until supplied, they use the overall benchmark.
- [ ] Can universities send a full finish date? Records hold only month and year.
- [ ] Can the live system tell which student portal tools someone opened?
