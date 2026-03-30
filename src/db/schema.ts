import { mysqlTable, varchar, text, int } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  // On remplace 'serial' par 'int' avec autoincrement manuel
  id: int("id").primaryKey().autoincrement(), 
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: text("password").notNull(),
});