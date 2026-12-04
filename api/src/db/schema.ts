import { pgTable, text } from "drizzle-orm/pg-core";

/** Supports de stockage : les fichiers référencent (support, chemin relatif) (EX-TRA-06, EX-MIG-01). */
export const supports = pgTable("supports", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
});
