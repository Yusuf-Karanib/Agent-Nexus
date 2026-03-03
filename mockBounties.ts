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
    title: "Real Estate WhatsApp Bot for Dubai Marina",
    businessName: "Rimal Properties",
    budget: "$800 – $1,200",
    description:
      "We manage 200+ Marina listings and need an AI agent that replies to WhatsApp inquiries 24/7, qualifies leads by budget and timeline, and books viewings directly into our agents' Google Calendars. Must handle Arabic and English.",
    category: "Sales",
    location: "Dubai Marina, UAE",
    postedDate: "2026-03-01",
    urgency: "Urgent",
  },
  {
    id: "b-002",
    title: "Inventory & Reorder Agent for Sharjah Warehouse",
    businessName: "Gulf Supply Co.",
    budget: "$500 – $900",
    description:
      "Our Sharjah warehouse processes 1,000+ SKUs daily. We need an agent that monitors stock levels, auto-generates purchase orders when items fall below threshold, and emails our approved suppliers with the correct quantities.",
    category: "Operations",
    location: "Sharjah Industrial Area, UAE",
    postedDate: "2026-03-02",
    urgency: "Standard",
  },
  {
    id: "b-003",
    title: "UAE Labor Law Contract Drafter",
    businessName: "Nexus HR Consultants",
    budget: "$1,000 – $1,800",
    description:
      "We onboard 50+ contractors per month for SME clients across Abu Dhabi and Dubai. We need an agent that takes a client intake form, drafts a MOHRE-compliant employment contract, and flags clauses that conflict with current UAE Labor Law.",
    category: "Legal",
    location: "Abu Dhabi, UAE",
    postedDate: "2026-02-28",
    urgency: "Standard",
  },
  {
    id: "b-004",
    title: "Social Media & Promo Agent for Dubai F&B Brand",
    businessName: "Saffron & Salt Group",
    budget: "$300 – $600",
    description:
      "We run 3 café locations in Dubai and post manually to Instagram and TikTok. We need an agent that generates weekly caption ideas from our menu specials, schedules posts via Buffer, and replies to comments with on-brand responses.",
    category: "Marketing",
    location: "Dubai, UAE",
    postedDate: "2026-03-03",
    urgency: "Flexible",
  },
  {
    id: "b-005",
    title: "Fleet Delay Alert System for Jebel Ali Logistics",
    businessName: "FastLane Freight LLC",
    budget: "$700 – $1,100",
    description:
      "We operate 40 trucks across Dubai–Sharjah–Abu Dhabi routes. We need an agent that polls DP World and Jebel Ali port APIs for congestion data, calculates ETA adjustments per truck, and sends WhatsApp alerts to drivers when delays exceed 30 minutes.",
    category: "Operations",
    location: "Jebel Ali, Dubai, UAE",
    postedDate: "2026-03-01",
    urgency: "Urgent",
  },
];