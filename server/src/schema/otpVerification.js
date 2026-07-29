import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const otpVerification = pgTable("otpVerification", {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    otp: text("otp").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").defaultNow().notNull(),
});