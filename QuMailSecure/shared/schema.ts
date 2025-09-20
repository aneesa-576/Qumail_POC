import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const emails = pgTable("emails", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").references(() => users.id).notNull(),
  toEmail: text("to_email").notNull(),
  subject: text("subject").notNull(),
  encryptedBody: text("encrypted_body").notNull(),
  securityLevel: integer("security_level").notNull(), // 1=Quantum, 2=Quantum-Aided, 3=PQC, 4=Standard
  attachments: jsonb("attachments").$type<{ name: string; encryptedData: string }[]>(),
  isRead: integer("is_read").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cryptoKeys = pgTable("crypto_keys", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  keyType: text("key_type").notNull(), // 'quantum', 'aes', 'pqc'
  keyData: text("key_data").notNull(),
  bitLength: integer("bit_length").notNull(),
  status: text("status").notNull().default("active"), // 'active', 'revoked'
  createdAt: timestamp("created_at").defaultNow(),
});

// Zod schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  name: true,
});

export const insertEmailSchema = createInsertSchema(emails).pick({
  toEmail: true,
  subject: true,
  encryptedBody: true,
  securityLevel: true,
  attachments: true,
});

export const insertCryptoKeySchema = createInsertSchema(cryptoKeys).pick({
  keyType: true,
  keyData: true,
  bitLength: true,
  status: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertEmail = z.infer<typeof insertEmailSchema>;
export type Email = typeof emails.$inferSelect;
export type InsertCryptoKey = z.infer<typeof insertCryptoKeySchema>;
export type CryptoKey = typeof cryptoKeys.$inferSelect;

// Security level enum for frontend use
export const SecurityLevel = {
  QUANTUM: 1,
  QUANTUM_AIDED: 2,
  POST_QUANTUM: 3,
  STANDARD_AES: 4,
} as const;

export const SecurityLevelNames = {
  [SecurityLevel.QUANTUM]: "Quantum Secure (OTP)",
  [SecurityLevel.QUANTUM_AIDED]: "Quantum-Aided AES",
  [SecurityLevel.POST_QUANTUM]: "Post-Quantum Crypto (PQC)",
  [SecurityLevel.STANDARD_AES]: "Standard AES-256",
} as const;