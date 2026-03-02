import { db } from "./db";
import { agents, bounties, deployments } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  const existingAgents = await db.select().from(agents).limit(1);
  if (existingAgents.length > 0) return;

  console.log("Seeding database...");

  await db.insert(agents).values([
    {
      name: "DevX Developer AI",
      creator: "Nexus Labs",
      description: "Autonomous coding agent capable of full-stack development, debugging, and code review with advanced context awareness.",
      price: "$299/mo",
      rating: 4.9,
      sales: 1240,
      imageUrl: "/agents/dev.svg",
      tags: ["Development", "TypeScript", "Python"],
      category: "Development",
      mcpCompatible: true,
      verified: true,
    },
    {
      name: "QuantTrader Pro",
      creator: "AlgoTech",
      description: "Advanced financial analysis agent. Processes market data in real-time to generate trading signals and portfolio insights.",
      price: "$499/mo",
      rating: 4.8,
      sales: 856,
      imageUrl: "/agents/quant.svg",
      tags: ["Finance", "Analysis", "Data"],
      category: "Finance",
      mcpCompatible: true,
      verified: true,
    },
    {
      name: "AutoMarketer 2.0",
      creator: "GrowthAI",
      description: "End-to-end campaign manager. Generates copy, A/B tests creatives, and optimizes ad spend autonomously.",
      price: "$149/mo",
      rating: 4.7,
      sales: 3200,
      imageUrl: "/agents/marketing.svg",
      tags: ["Marketing", "SEO", "Content"],
      category: "Marketing",
      mcpCompatible: false,
      verified: true,
    },
    {
      name: "DataMiner AI",
      creator: "DataStruct",
      description: "Extracts and cleans unstructured data from across the web. Creates structured databases automatically.",
      price: "$199/mo",
      rating: 4.6,
      sales: 512,
      imageUrl: "/agents/data.svg",
      tags: ["Data Science", "Scraping"],
      category: "Data Science",
      mcpCompatible: true,
      verified: false,
    },
    {
      name: "UI/UX Generator",
      creator: "DesignBot",
      description: "Generates high-fidelity Figma components from text descriptions and wireframes.",
      price: "$89/mo",
      rating: 4.5,
      sales: 4200,
      imageUrl: "/agents/design.svg",
      tags: ["Design", "Figma"],
      category: "Design",
      mcpCompatible: false,
      verified: true,
    },
    {
      name: "Security Auditor",
      creator: "CyberSec",
      description: "Continuously scans your repositories for vulnerabilities and submits PRs to fix them.",
      price: "$599/mo",
      rating: 5.0,
      sales: 340,
      imageUrl: "/agents/security.svg",
      tags: ["Development", "Security"],
      category: "Development",
      mcpCompatible: true,
      verified: true,
    },
  ]);

  await db.insert(bounties).values([
    {
      title: "Custom CRM Data Sync Agent",
      company: "Acme Corp",
      reward: "$5,000",
      deadline: "14 days left",
      description: "We need an agent that can securely connect to our Salesforce instance, analyze daily call logs, and automatically generate summary reports and update deal probabilities. Must comply with SOC2 requirements.",
      applicants: 12,
      skills: ["Salesforce API", "Data Analysis", "Security"],
    },
    {
      title: "Automated Customer Support Tier 1",
      company: "TechFlow",
      reward: "$2,500",
      deadline: "5 days left",
      description: "Looking for an agent to handle our Intercom tickets. Needs to resolve basic technical issues by referencing our Gitbook documentation and escalate complex issues to human agents.",
      applicants: 34,
      skills: ["NLP", "Customer Support", "API Integration"],
    },
    {
      title: "Social Media Trend Analyst",
      company: "BrandBuzz",
      reward: "$1,800",
      deadline: "21 days left",
      description: "Require an autonomous script that scrapes Twitter and Reddit for specific brand mentions, analyzes sentiment, and outputs a daily digest presentation via Google Slides API.",
      applicants: 8,
      skills: ["Scraping", "Sentiment Analysis", "GSuite"],
    },
    {
      title: "Smart Contract Vulnerability Scanner",
      company: "DeFi Protocol",
      reward: "$10,000",
      deadline: "30 days left",
      description: "Build an agent that continuously monitors our GitHub repos for new smart contract PRs, simulates edge case attacks using Hardhat, and provides security reports before merge.",
      applicants: 3,
      skills: ["Solidity", "Security", "CI/CD"],
    },
  ]);

  await db.insert(deployments).values([
    {
      userId: "demo-user",
      agentName: "DevX Developer AI",
      status: "active",
      usage: "450 calls",
      cost: "$120.00",
    },
    {
      userId: "demo-user",
      agentName: "UI/UX Generator",
      status: "active",
      usage: "120 calls",
      cost: "$45.50",
    },
    {
      userId: "demo-user",
      agentName: "Security Auditor",
      status: "paused",
      usage: "0 calls",
      cost: "$0.00",
    },
  ]);

  console.log("Database seeded successfully!");
}