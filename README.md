# RISE HE Portal

The full build brief is at `docs/webportal-project.md`. Design: open `docs/design/portal-v2.html` in a browser.
Cursor rules are in `.cursor/rules/`, and agent instructions are in `AGENTS.md`.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000. The demo workspace is Bucks, signed in as Euan M. Figures are example data. Sign-in is not connected yet.

## First prompt to give Cursor
> Read AGENTS.md, .cursor/rules/rise-he-core.mdc, docs/webportal-project.md and docs/pulse-ui-kit/README.md. Then open docs/design/portal-v2.html. Do not write code yet. Summarise the product, list the phases from section 10, and propose the repo structure and tech stack for P0. List any conflicts between the brief and v2 for me to confirm.

## Prompt for each phase after that
> Build phase P<n> only, per section 10 of docs/webportal-project.md, matching the v2 screens it covers. When done, check every acceptance criterion for P<n>, list any gaps, and update DECISIONS.md and OPEN-QUESTIONS.md.
