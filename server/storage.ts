import {
  type User, type InsertUser,
  type Agent, type InsertAgent,
  type Bounty, type InsertBounty,
  type Deployment, type InsertDeployment,
  users, agents, bounties, deployments,
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAgents(category?: string, search?: string): Promise<Agent[]>;
  getAgent(id: string): Promise<Agent | undefined>;
  createAgent(agent: InsertAgent): Promise<Agent>;

  getBounties(): Promise<Bounty[]>;
  getBounty(id: string): Promise<Bounty | undefined>;
  createBounty(bounty: InsertBounty): Promise<Bounty>;

  getDeployments(userId: string): Promise<Deployment[]>;
  createDeployment(deployment: InsertDeployment): Promise<Deployment>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAgents(category?: string, search?: string): Promise<Agent[]> {
    let query = db.select().from(agents);
    
    const conditions = [];
    if (category && category !== "All") {
      conditions.push(eq(agents.category, category));
    }
    if (search) {
      conditions.push(
        or(
          ilike(agents.name, `%${search}%`),
          ilike(agents.creator, `%${search}%`),
          ilike(agents.description, `%${search}%`)
        )!
      );
    }

    if (conditions.length > 0) {
      return db.select().from(agents).where(conditions.length === 1 ? conditions[0] : or(...conditions.map(c => c))!).orderBy(desc(agents.sales));
    }

    return db.select().from(agents).orderBy(desc(agents.sales));
  }

  async getAgent(id: string): Promise<Agent | undefined> {
    const [agent] = await db.select().from(agents).where(eq(agents.id, id));
    return agent;
  }

  async createAgent(insertAgent: InsertAgent): Promise<Agent> {
    const [agent] = await db.insert(agents).values(insertAgent).returning();
    return agent;
  }

  async getBounties(): Promise<Bounty[]> {
    return db.select().from(bounties).orderBy(desc(bounties.createdAt));
  }

  async getBounty(id: string): Promise<Bounty | undefined> {
    const [bounty] = await db.select().from(bounties).where(eq(bounties.id, id));
    return bounty;
  }

  async createBounty(insertBounty: InsertBounty): Promise<Bounty> {
    const [bounty] = await db.insert(bounties).values(insertBounty).returning();
    return bounty;
  }

  async getDeployments(userId: string): Promise<Deployment[]> {
    return db.select().from(deployments).where(eq(deployments.userId, userId));
  }

  async createDeployment(insertDeployment: InsertDeployment): Promise<Deployment> {
    const [deployment] = await db.insert(deployments).values(insertDeployment).returning();
    return deployment;
  }
}

export const storage = new DatabaseStorage();