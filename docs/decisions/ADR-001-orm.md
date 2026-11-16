# ADR 001 — Drizzle and Postgres row-level security

**Status:** accepted
**Date:** 15 November 2026

## Decision

PostgreSQL is the database. Drizzle is the query layer and owns migrations in `db/`. The schema itself lands in P1.

## Why

Every tenant-owned row carries `tenant_id`. The app sets `app.tenant_id` for the transaction, and row-level security enforces it. Drizzle keeps that SQL visible. A query that skips the tenant setting must fail the isolation suite, which also arrives in P1.

## Consequences

P0 has no database connection and no tables. Do not store graduates, messages or files in the app folder.
