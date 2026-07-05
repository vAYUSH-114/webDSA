import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// 'users' table schema for user registration and authentication
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name'),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
