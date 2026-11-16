# AGENTS.md - RISE HE Portal

**What this is:** RISE HE Portal, a multi-tenant SaaS portal for UK universities. It gives institutional data analysts graduate-outcomes analytics (TEF post-study indicators: progression, use of skills, earnings; Jisc Graduate Outcomes timing buffers; RAG risk per graduate) and gives careers teams a CRM-style workspace to contact and support graduates (email, phone, WhatsApp campaigns). One codebase, one subdomain per university.

**Read before doing anything:**
1. `.cursor/rules/rise-he-core.mdc` - the rules.
2. `docs/webportal-project.md` - the full build brief (features, data model, logic, phases, acceptance criteria).
3. `docs/design/portal-v2.html` - the visual source of truth. Open it in a browser.
4. `docs/pulse-ui-kit/README.md` - the component and token kit to build with.

**Priority when sources conflict:** brief for behaviour and logic; `portal-v2.html` for look and layout; the archive mockup only fills gaps.

**Working loop:** pick the next phase in brief section 10, then build it, check it against the acceptance criteria, compare it with v2 screens, log decisions in `docs/DECISIONS.md` and log unknowns in `docs/OPEN-QUESTIONS.md`.

**Milestones:** demo-ready 15 Jan 2027, demos from 18 Jan 2027, first two universities live and ready to message students by 28 Feb 2027.

## Visual review

When a `marklayer.app/s/…` link is shared, connect to that room over the MarkLayer MCP server. Acknowledge each annotation before editing it, resolve it with a one-line summary of what changed, and dismiss it with a reason if you cannot act on it. Do not embed a MarkLayer script in the portal.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
