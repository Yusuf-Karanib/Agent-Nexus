// data/mockBounties.ts

export interface Bounty {
  id: string;
  title: string;
  businessName: string;
  budget: string;
  description: string;
  category: string;
  location: string;
  postedDate: string;
  urgency: "Urgent" | "Standard" | "Flexible";
}

export const mockBounties: Bounty[] = [
  {
    id: "b-001",
    title: "WhatsApp Inquiry Bot for Dubai Marina Real Estate",
    businessName: "Marina Prestige Properties",
    budget: "$1,500",
    description:
      "We handle 100+ daily WhatsApp inquiries for our Dubai Marina portfolio across English and Russian-speaking buyer segments. We need an AI agent that responds instantly in both languages, qualifies leads by budget and move-in timeline, and schedules viewings directly into our brokers' calendars. Must integrate with our existing CRM.",
    category: "Sales",
    location: "Dubai Marina, UAE",
    postedDate: "2026-03-01",
    urgency: "Urgent",
  },
  {
    id: "b-002",
    title: "Inventory Tracking & Alert Agent for Sharjah Warehouse",
    businessName: "Gulf Industrial Supplies LLC",
    budget: "$800",
    description:
      "Our Sharjah Industrial Area warehouse holds 2,000+ SKUs across three product lines. Stock counts are updated manually on spreadsheets and we suffer frequent stockouts. We need an agent that monitors live inventory levels, triggers reorder alerts when items hit minimum thresholds, and auto-drafts purchase orders to our approved supplier list.",
    category: "Operations",
    location: "Sharjah Industrial Area, UAE",
    postedDate: "2026-03-02",
    urgency: "Standard",
  },
  {
    id: "b-003",
    title: "Table Booking & Dietary Notes AI for Downtown Dubai Café",
    businessName: "Canvas Café & Kitchen",
    budget: "$500",
    description:
      "We're a 60-cover café in Downtown Dubai running a high-turnover lunch and dinner service. Our team manually handles all reservation calls and WhatsApp messages. We need an AI agent that takes table bookings, captures party size, time preferences, and any dietary requirements, and sends automated confirmation messages to guests.",
    category: "Operations",
    location: "Downtown Dubai, UAE",
    postedDate: "2026-03-03",
    urgency: "Flexible",
  },
  {
    id: "b-004",
    title: "UAE Civil Code Document Summarizer for Abu Dhabi Law Firm",
    businessName: "Al Reem Legal Advocates",
    budget: "$2,000",
    description:
      "Our Abu Dhabi litigation team reviews 30–50 legal documents per week, many referencing the UAE Civil Code and DIFC regulations. We need an AI agent that ingests uploaded PDFs, extracts key clauses, flags any conflicts with current UAE Civil Code articles, and outputs a structured summary our lawyers can review in under two minutes.",
    category: "Legal",
    location: "Abu Dhabi, UAE",
    postedDate: "2026-02-28",
    urgency: "Standard",
  },
  {
    id: "b-005",
    title: "Route Optimizer for 5-Truck Jebel Ali Logistics Fleet",
    businessName: "FastLane Freight LLC",
    budget: "$1,200",
    description:
      "We operate a 5-truck fleet running daily routes between Jebel Ali Port, Dubai Industrial City, and Abu Dhabi. Port congestion and last-minute client additions cause constant delays. We need an agent that pulls live DP World port status data, recalculates the optimal daily route for each truck, and pushes updated instructions to drivers via WhatsApp before their 6 AM departure.",
    category: "Operations",
    location: "Jebel Ali, Dubai, UAE",
    postedDate: "2026-03-01",
    urgency: "Urgent",
  },
];