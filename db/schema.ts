import { customType, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea"
  },
})

/** Colleague screen notes only. Not part of the university data model. */
export const screenNotes = pgTable("screen_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  author: text("author").notNull(),
  comment: text("comment").notNull(),
  path: text("path").notNull(),
  title: text("title"),
  image: bytea("image").notNull(),
  imageType: text("image_type").notNull().default("image/png"),
  screen: bytea("screen"),
  screenType: text("screen_type"),
  zohoSyncedAt: timestamp("zoho_synced_at", { withTimezone: true }),
})
