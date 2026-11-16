# ADR 002 — Host on Plesk

**Status:** accepted
**Date:** 15 November 2026

## Decision

Production is one Next.js app on Plesk, with many university subdomains on the same deployment. `npm start` binds `0.0.0.0` and uses the `PORT` environment variable.

## Why

This matches the Pulse hosting pattern: one project, one process, tenant chosen from the `Host` header. Plesk is the host Euan operates. A managed platform was the other option and was not chosen.

## Consequences

- Logos, imports and exports must live outside the release directory, or in object storage. A deploy that replaces the app folder will delete files stored inside it.
- Background work (imports, reminders, the 90-day lock sweep) needs a second Node process. That process is not part of P0.
- Wildcard TLS and custom survey domains are a later phase.
- Local development uses `npm run dev`. P0 does not require a Plesk server.
