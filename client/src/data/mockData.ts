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
    name: "DevX Developer AI",
    creator: "Nexus Labs",
    description: "Autonomous coding agent capable of full-stack development, debugging, and code review with advanced context awareness.",
    price: "$299/mo",
    rating: 4.9,
    sales: 1240,
    tags: ["Development", "TypeScript", "Python"],
    category: "Development",
    mcpCompatible: true,
    verified: true,
  },
  {
    id: "2",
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
    id: "3",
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
    id: "4",
    name: "DataMiner AI",
    creator: "DataStruct",
    description: "Extracts and cleans unstructured data from across the web. Creates structured databases automatically.",
    price: "$199/mo",
    rating: 4.6,
    sales: 512,
    tags: ["Data Science", "Scraping"],
    category: "Data Science",
    mcpCompatible: true,
    verified: false,
  },
  {
    id: "5",
    name: "UI/UX Generator",
    creator: "DesignBot",
    description: "Generates high-fidelity Figma components from text descriptions and wireframes.",
    price: "$89/mo",
    rating: 4.5,
    sales: 4200,
    tags: ["Design", "Figma"],
    category: "Design",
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