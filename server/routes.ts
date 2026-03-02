import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAgentSchema, insertBountySchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/agents", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const search = req.query.search as string | undefined;
      const agents = await storage.getAgents(category, search);
      res.json(agents);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch agents" });
    }
  });

  app.get("/api/agents/:id", async (req, res) => {
    try {
      const agent = await storage.getAgent(req.params.id);
      if (!agent) return res.status(404).json({ message: "Agent not found" });
      res.json(agent);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch agent" });
    }
  });

  app.post("/api/agents", async (req, res) => {
    try {
      const parsed = insertAgentSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
      const agent = await storage.createAgent(parsed.data);
      res.status(201).json(agent);
    } catch (error) {
      res.status(500).json({ message: "Failed to create agent" });
    }
  });

  app.get("/api/bounties", async (_req, res) => {
    try {
      const bounties = await storage.getBounties();
      res.json(bounties);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bounties" });
    }
  });

  app.get("/api/bounties/:id", async (req, res) => {
    try {
      const bounty = await storage.getBounty(req.params.id);
      if (!bounty) return res.status(404).json({ message: "Bounty not found" });
      res.json(bounty);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bounty" });
    }
  });

  app.post("/api/bounties", async (req, res) => {
    try {
      const parsed = insertBountySchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
      const bounty = await storage.createBounty(parsed.data);
      res.status(201).json(bounty);
    } catch (error) {
      res.status(500).json({ message: "Failed to create bounty" });
    }
  });

  app.get("/api/deployments/:userId", async (req, res) => {
    try {
      const deployments = await storage.getDeployments(req.params.userId);
      res.json(deployments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deployments" });
    }
  });

  app.get("/api/dashboard/stats", async (_req, res) => {
    try {
      const deployments = await storage.getDeployments("demo-user");
      const activeCount = deployments.filter(d => d.status === "active").length;
      const totalCost = deployments.reduce((sum, d) => {
        const val = parseFloat(d.cost.replace("$", "")) || 0;
        return sum + val;
      }, 0);

      res.json({
        activeDeployments: activeCount,
        monthlySpend: `$${totalCost.toFixed(2)}`,
        apiCalls: "1.2M",
        stats: {
          deploymentsChange: "+2 this week",
          spendChange: "-$40 vs last month",
          callsChange: "+15% this week",
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  return httpServer;
}