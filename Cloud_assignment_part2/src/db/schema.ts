import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const countTable = pgTable("count", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  count: integer().notNull().default(0),
});
