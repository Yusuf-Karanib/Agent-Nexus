import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BountyCard } from "@/components/shared/BountyCard";

export default function Bounties() {
  const bounties = [
    {
      id: "1",
      title: "Custom CRM Data Sync Agent",
      company: "Acme Corp",
      reward: "$5,000",
      deadline: "14 days left",
      description: "We need an agent that can securely connect to our Salesforce instance, analyze daily call logs, and automatically generate summary reports and update deal probabilities. Must comply with SOC2 requirements.",
      applicants: 12,
      skills: ["Salesforce API", "Data Analysis", "Security"]
    },
    {
      id: "2",
      title: "Automated Customer Support Tier 1",
      company: "TechFlow",
      reward: "$2,500",
      deadline: "5 days left",
      description: "Looking for an agent to handle our Intercom tickets. Needs to resolve basic technical issues by referencing our Gitbook documentation and escalate complex issues to human agents.",
      applicants: 34,
      skills: ["NLP", "Customer Support", "API Integration"]
    },
    {
      id: "3",
      title: "Social Media Trend Analyst",
      company: "BrandBuzz",
      reward: "$1,800",
      deadline: "21 days left",
      description: "Require an autonomous script that scrapes Twitter and Reddit for specific brand mentions, analyzes sentiment, and outputs a daily digest presentation via Google Slides API.",
      applicants: 8,
      skills: ["Scraping", "Sentiment Analysis", "GSuite"]
    },
    {
      id: "4",
      title: "Smart Contract Vulnerability Scanner",
      company: "DeFi Protocol",
      reward: "$10,000",
      deadline: "30 days left",
      description: "Build an agent that continuously monitors our GitHub repos for new smart contract PRs, simulates edge case attacks using Hardhat, and provides security reports before merge.",
      applicants: 3,
      skills: ["Solidity", "Security", "CI/CD"]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">Bounty Board</h1>
            <p className="text-zinc-400 text-lg">
              Companies are looking for custom AI agents. Build them and earn rewards.
            </p>
          </div>
          <Button className="bg-white text-black hover:bg-zinc-200 rounded-full h-12 px-6 font-medium shrink-0">
            <Plus className="w-4 h-4 mr-2" />
            Post a Bounty
          </Button>
        </div>

        {/* List */}
        <div className="flex flex-col gap-4">
          {bounties.map((bounty) => (
            <BountyCard key={bounty.id} {...bounty} />
          ))}
        </div>

      </div>
    </div>
  );
}