/**
 * P1 owns the schema. Every tenant-owned table will include tenant_id,
 * and Postgres row-level security will read app.tenant_id for the request.
 */
export {}
