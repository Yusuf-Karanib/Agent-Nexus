// data/mockBounties.ts

export interface Bounty {
  id: string;
  businessName: string;
  title: string;
  description: string;
  budget: string;
  location: string;
  postedDate: string;
  category: "Fitness" | "F&B" | "Retail" | "Real Estate" | "Healthcare";
  urgency: "Urgent" | "Standard" | "Flexible";
}

export const mockBounties: Bounty[] = [
  {
    id: "bounty-001",
    businessName: "Iron Peak Gym",
    title: "Class Booking & Membership Bot",
    description:
      "We run a 3-floor gym in Sharjah with over 40 weekly classes across CrossFit, yoga, and combat sports. We need an AI agent that handles class bookings via WhatsApp, sends reminders 1 hour before sessions, manages waitlists when classes are full, and auto-cancels no-shows after 3 strikes. Must support Arabic and English.",
    budget: "AED 4,500 – 7,000",
    location: "Sharjah, Al Qasimia",
    postedDate: "2026-02-28",
    category: "Fitness",
    urgency: "Urgent",
  },
  {
    id: "bounty-002",
    businessName: "Saffron & Salt Café",
    title: "Inventory & Daily Order Agent",
    description:
      "We're a specialty café in Dubai Media City serving around 300 covers a day. Inventory management is done manually on spreadsheets and we constantly over- or under-order. We need an agent that tracks ingredient consumption in real time, predicts next-day orders based on our menu rotation and historical data, and sends a purchase order draft to our supplier each evening by 8 PM.",
    budget: "AED 6,000 – 9,500",
    location: "Dubai, Media City",
    postedDate: "2026-03-01",
    category: "F&B",
    urgency: "Standard",
  },
  {
    id: "bounty-003",
    businessName: "Majid Al Futtaim Retail (Franchise Partner)",
    title: "Customer Returns & Exchange Automation Agent",
    description:
      "We operate 4 fashion retail outlets across Abu Dhabi and Ajman. Our returns desk is overwhelmed — especially post-Eid. We need an agent that validates return eligibility against our policy, generates exchange or refund vouchers, updates our POS inventory in real time, and escalates edge cases to a human supervisor. Integration with our existing Shopify POS is required.",
    budget: "AED 12,000 – 18,000",
    location: "Abu Dhabi + Ajman (Multi-site)",
    postedDate: "2026-02-25",
    category: "Retail",
    urgency: "Standard",
  },
  {
    id: "bounty-004",
    businessName: "Rimal Properties",
    title: "AI Leasing Inquiry & Viewing Scheduler",
    description:
      "We manage 320+ residential units across Jumeirah Village Circle and Dubai Silicon Oasis. Our agents spend 60% of their time answering repeat WhatsApp inquiries about availability, pricing, and T&Cs. We need an AI agent that qualifies leads, answers FAQs from our property database, books viewing appointments directly into our agents' Google Calendars, and passes hot leads to the right agent by area.",
    budget: "AED 8,000 – 13,500",
    location: "Dubai, JVC & Silicon Oasis",
    postedDate: "2026-03-02",
    category: "Real Estate",
    urgency: "Urgent",
  },
  {
    id: "bounty-005",
    businessName: "NoorCare Medical Centre",
    title: "Patient Appointment & Follow-Up Agent",
    description:
      "We are a private GP and specialist clinic in Sharjah with 6 doctors across general practice, dermatology, and pediatrics. We need a bilingual (Arabic/English) agent that books appointments via WhatsApp and our website widget, sends prescription pickup reminders, follows up with patients 48 hours post-visit with a short satisfaction survey, and flags urgent symptoms for immediate callback. Full HAAD compliance required.",
    budget: "AED 9,000 – 15,000",
    location: "Sharjah, Al Nahda",
    postedDate: "2026-03-03",
    category: "Healthcare",
    urgency: "Flexible",
  },
];