import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name").notNull(),
  plan: text("plan").notNull().default("free"),
  avatarInitials: text("avatar_initials").notNull().default("??"),
});

export const agents = pgTable("agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  creator: text("creator").notNull(),
  description: text("description").notNull(),
  price: text("price").notNull(),
  rating: real("rating").notNull().default(0),
  sales: integer("sales").notNull().default(0),
  imageUrl: text("image_url").notNull().default("/placeholder-agent.png"),
  tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
  category: text("category").notNull().default("Development"),
  mcpCompatible: boolean("mcp_compatible").notNull().default(false),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const bounties = pgTable("bounties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  company: text("company").notNull(),
  reward: text("reward").notNull(),
  deadline: text("deadline").notNull(),
  description: text("description").notNull(),
  applicants: integer("applicants").notNull().default(0),
  skills: text("skills").array().notNull().default(sql`'{}'::text[]`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const deployments = pgTable("deployments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  agentName: text("agent_name").notNull(),
  status: text("status").notNull().default("active"),
  usage: text("usage").notNull().default("0 calls"),
  cost: text("cost").notNull().default("$0.00"),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertAgentSchema = createInsertSchema(agents).omit({ id: true, createdAt: true });
export const insertBountySchema = createInsertSchema(bounties).omit({ id: true, createdAt: true });
export const insertDeploymentSchema = createInsertSchema(deployments).omit({ id: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agents.$inferSelect;
export type InsertBounty = z.infer<typeof insertBountySchema>;
export type Bounty = typeof bounties.$inferSelect;
export type InsertDeployment = z.infer<typeof insertDeploymentSchema>;
export type Deployment = typeof deployments.$inferSelect;