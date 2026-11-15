# Hosting & Technical Plan
Draft for decision and approval, not a vendor purchase or deployment instruction.

## Two distinct hosting decisions
| Route | Suitable use | Responsibilities and caveats |
|---|---|---|
| Existing Plesk static hosting | Marketing/demo: upload the single HTML file directly, HTTPS, synthetic-data/simulated-AI labels, remove directory listings and public source/test clutter | No build, CDN or backend dependency. This does not add authentication, persistence, tenant isolation or safe live processing. A public URL shares the demo; publication is a separate approved action. |
| Managed application + managed database + approved email/survey provider | Recommended narrow production MVP | Staff auth/MFA, server-enforced roles/tenant boundaries, relational storage, background queue, staging and production separation. Verify providers, regional contract requirements, subprocessors, international transfers, pricing, backup/restore and exit. |
| Plesk/VPS production backend | Consider only if the technical owner can operate it and client security accepts it | Patching, OS/app/DB hardening, monitoring, incident cover, backups/restores, queue operations, secrets and capacity fall on the team. Not the same as hosting one static file. Avoid choosing this solely because demo upload is easy. |

No specific vendor, price, region or production domain is approved. UK-only hosting is not a universal UK GDPR requirement; a university's contract/residency constraints still need checking. A suitable commercial .co.uk or .com can launch the business; defer .ac.uk eligibility work rather than blocking sales. Domain purchase, DNS changes and deployment require later approval.

## Production control checklist
1. Managed staff authentication, MFA, analyst/careers/admin roles, least privilege, export controls and no shared accounts.
2. Tenant key enforced server-side on records, queries, uploads, exports and background jobs; deny cross-university access and test it explicitly.
3. Secure import: university-approved minimal CSV schema, stable IDs, validation, preview/rejection report, deduplication, reconciliation and idempotent re-import. No real graduate files in general ClickUp tasks or sales demos.
4. Versioned survey, routing, answer provenance and audit events; review every route before freezing the first live campaign. Do not ship full drag/drop parity as a launch dependency.
5. Reliable email delivery: approved sender/domain, seed tests, human audience/template approval, opt-out/contact preference/suppression rules, rate limits, retries/dead-letter queue and send idempotency. Never retry a timeout blindly and send twice.
6. Durable analyst and careers slice: valid denominators and unknowns, versioned benchmark metadata, clear operational proxies, safe CSV; owners/due dates/notes on careers tasks. No autonomous contact.
7. TLS, encryption at rest, managed secrets, environment separation, patch/dependency checks, minimal logs, alerts, audit/access review, backups and observed restore test. Agree recovery targets and incident contacts; do not invent certifications or availability guarantees.
8. Contract/DPA, lawful purposes/bases, privacy notices, DPIA screening/assessment where required, authorised subprocessors/transfers, retention/deletion/return and subject-rights assistance before live import. University DPO/legal/security sign-offs remain external dependencies.
9. Keyboard/mobile/chart accessibility and WCAG 2.2 AA review against institutional requirements; reconciled KPI mathematics and permissions tests.
10. AI starts as deterministic/reviewable summaries. No external-model access to personal data, training, recording or automated decisions until purposes, necessity, contracts, provider retention and approval are documented.

## Channel and cost decision
Email invitations to an approved web survey minimise version-one scope. Production conversational WhatsApp is optional, not silently abandoned: obtain a written decision on need, business onboarding, opt-ins/other permissions, template rules, provider limits, actual tariff and approval lead time. Do not treat message counts as invoices: channel/session/template/segment rules differ by provider and may change.

Budget must itemise hosting, database, backups, auth, messaging/survey, logging, domain, security/legal review and paid support. Obtain real quotes and agree a monthly ceiling and alert owner; no purchase, automatic scaling spend or contract is authorised by this draft. Keep deployment/rollback/recovery runbooks and an export/exit path.

## Gates
Demo-ready 15 January 2027; production-ready target 12 February. Production controls and each client's signed authority must both pass before real import. Campaign-ready by 26 February requires final approved audience, suppression, sender/content and named advisers. If approvals or critical controls fail, delay live processing; use synthetic demonstrations only.

## WhatsApp provider decision and planning costs
Choose the channel urgently before committing the production build. Twilio is the current recommendation for a developer-led integration, not a selected or purchased supplier. Respond.io and Landbot are alternatives to evaluate against the branching survey, audit/export, permissions, privacy, onboarding and actual total price. IFTTT is not the proposed native WhatsApp Business survey platform. Email-to-web-survey remains a scope-reduction proposal, not a decision to drop the intended WhatsApp experience.

The 2026 HE Version 2 reconstructed completed routes use 12–20 university outbound and 11–19 student inbound messages; typical straightforward paid employment is 16 outbound plus 15 inbound. Each prompt with its choices counts as one message. Invalid answers, partial routes, reminders and adviser follow-up add volume.

Planning figures supplied in project research (not live quotes): Meta UK marketing template US$0.0635; business-outbound service messages US$0.022 after the first 1,000 free per business number/month under the researched October 2026 schedule; user inbound is Meta-free. Twilio adds US$0.005 per inbound/outbound message. Example assumes the initial invitation is the paid marketing template and the remaining messages follow applicable service-window rules, with the 1,000 free service allowance UNUSED. Confirm current account eligibility, classification, session rules and rates before quoting a client.

At planning FX US$1 = £0.79 (not a live exchange rate), completed routes are approximately £0.33–£0.53, with typical 16-out/15-in around £0.43; a non-response initial invitation around £0.05. For 1,000 invited graduates with 300 typical completions: approximately US$190.50 / £150; with all 1,000 completing: approximately US$526.50 / £416, assuming that free allowance is otherwise unused. Partial replies, reminders, provider subscription/minimums, development, hosting, AI and VAT are excluded. These are communication-usage planning examples, NOT a full service quotation.

Opening six activity choices can be evaluated as an approved template with six quick replies (researched maximum ten). Session reply buttons allow three; list messages up to ten. Life satisfaction 0–10 has eleven choices, so support typed numeric replies rather than pretending all fit one ten-item list. Confirm current provider/API capabilities and test actual delivery.

Sources to recheck at launch: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing and https://www.twilio.com/en-us/whatsapp/pricing
