# NEXUS - AI Agent Marketplace

## Overview
A high-end, modern AI Agent Marketplace featuring autonomous agent discovery, a bounty board for custom requests, and a user dashboard.

## Architecture
- **Frontend**: React + Vite + TailwindCSS v4 + shadcn/ui components
- **Backend**: Express.js with RESTful API routes
- **Database**: PostgreSQL with Drizzle ORM
- **Routing**: wouter (frontend), Express (backend)
- **State Management**: TanStack React Query

## Key Files
- `shared/schema.ts` - Drizzle data models (users, agents, bounties, deployments)
- `server/db.ts` - Database connection pool
- `server/storage.ts` - Storage interface with DatabaseStorage implementation
- `server/routes.ts` - API routes (/api/agents, /api/bounties, /api/deployments, /api/dashboard/stats)
- `server/seed.ts` - Database seeder with sample data
- `client/src/App.tsx` - Main app with routing
- `client/src/pages/` - Home, Marketplace, Bounties, Dashboard, Admin, SellerDashboard pages
- `client/src/components/shared/` - AgentCard, BountyCard, BountyList reusable components
- `client/src/components/layout/` - Navbar with glassmorphism and role toggle
- `client/src/lib/roles.ts` - Role system (BUYER/SELLER/ADMIN) with useRole hook
- `client/src/data/mockData.ts` - Mock agent data (local, no DB)
- `client/src/data/mockBounties.ts` - Mock bounty data (local, no DB)

## API Endpoints
- `GET /api/agents` - List agents (supports ?category=X&search=Y)
- `GET /api/agents/:id` - Get single agent
- `POST /api/agents` - Create agent
- `GET /api/bounties` - List bounties
- `GET /api/bounties/:id` - Get single bounty
- `POST /api/bounties` - Create bounty
- `GET /api/deployments/:userId` - User deployments
- `GET /api/dashboard/stats` - Dashboard statistics

## Design
- Dark mode aesthetic with glassmorphism navigation
- Geist/Inter typography
- Category-based color coding for agent cards
- MCP Compatible badges on eligible agents