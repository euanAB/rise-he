# ADR 003 — Auth library is still open

**Status:** open
**Date:** 15 November 2026

## Context

P1 needs email and password, MFA, invitations, and later per-tenant SAML or OIDC. An identity-provider "admin" claim must never grant a RISE role by itself. The 90-day inactivity lock is mandatory.

## Recommendation

Better Auth, self-hosted on the same server as the app, so university data stays with the Postgres database. This is not a decision yet.

## What P0 does

The sign-in screen is the Pulse split layout, rebranded. Submitting it tells the person that sign-in is not connected. It does not create a session.
