CREATE TABLE IF NOT EXISTS "screen_notes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "author" text NOT NULL,
  "comment" text NOT NULL,
  "path" text NOT NULL,
  "title" text,
  "image" bytea NOT NULL,
  "image_type" text NOT NULL DEFAULT 'image/png',
  "zoho_synced_at" timestamptz
);

ALTER TABLE "screen_notes" ADD COLUMN IF NOT EXISTS "screen" bytea;
ALTER TABLE "screen_notes" ADD COLUMN IF NOT EXISTS "screen_type" text;
