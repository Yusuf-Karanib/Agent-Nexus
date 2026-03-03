export interface MockAgent {
  id: string;
  name: string;
  creator: string;
  description: string;
  price: string;
  rating: number;
  sales: number;
  tags: string[];
  category: string;
  mcpCompatible: boolean;
  verified: boolean;
}

export const mockAgents: MockAgent[] = [
  {
    id: "1",
    name: "Dubai Realty Lead-Gen",
    creator: "DXB-AI Labs",
    description: "Handles WhatsApp property inquiries, schedules viewings for Marina/JBR listings, and syncs with local CRMs like Property Finder.",
    price: "$150/mo",
    rating: 4.9,
    sales: 85,
    tags: ["Real Estate", "WhatsApp", "UAE"],
    category: "Sales",
    mcpCompatible: true,
    verified: true,
  },
  {
    id: "2",
    name: "Sharjah Logistics Tracker",
    creator: "DesertOps",
    description: "Autonomous agent for fleet owners. Tracks shipments through DP World APIs and alerts drivers of port delays in real-time.",
    price: "$99/mo",
    rating: 4.7,
    sales: 120,
    tags: ["Logistics", "Supply Chain", "Tracking"],
    category: "Operations",
    mcpCompatible: true,
    verified: true,
  },
  {
    id: "3",
    name: "QuantTrader Pro",
    creator: "AlgoTech",
    description: "Advanced financial analysis agent. Processes market data in real-time to generate trading signals and portfolio insights.",
    price: "$499/mo",
    rating: 4.8,
    sales: 856,
    tags: ["Finance", "Analysis", "Data"],
    category: "Finance",
    mcpCompatible: true,
    verified: true,
  },
  {
    id: "4",
    name: "Abu Dhabi Legal Clerk",
    creator: "Capital Legal AI",
    description: "Specialized in UAE Labor Law. Drafts contracts and checks compliance for local SMEs and startups.",
    price: "$250/mo",
    rating: 4.6,
    sales: 45,
    tags: ["Legal", "Compliance", "SME"],
    category: "Legal",
    mcpCompatible: false,
    verified: true,
  },
  {
    id: "5",
    name: "AutoMarketer 2.0",
    creator: "GrowthAI",
    description: "End-to-end campaign manager. Generates copy, A/B tests creatives, and optimizes ad spend autonomously.",
    price: "$149/mo",
    rating: 4.7,
    sales: 3200,
    tags: ["Marketing", "SEO", "Content"],
    category: "Marketing",
    mcpCompatible: false,
    verified: true,
  },
  {
    id: "6",
    name: "Security Auditor",
    creator: "CyberSec",
    description: "Continuously scans your repositories for vulnerabilities and submits PRs to fix them.",
    price: "$599/mo",
    rating: 5.0,
    sales: 340,
    tags: ["Development", "Security"],
    category: "Development",
    mcpCompatible: true,
    verified: true,
  },
];