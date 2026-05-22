# FlowState AI Planner

FlowState AI Planner is a local-first productivity cockpit for ambitious developers transitioning into Automation Engineering and AI Workflow Engineering.

## Core Experience
- Weekly schedule system (06:00–23:00 framing) with category blocks.
- Focus and productivity dashboard with consistency metrics.
- Career roadmap panel for staged growth (development → automation → AI workflows → intelligent systems).
- AI workflow learning tracker across Python, APIs, orchestration, RPA, and cybersecurity fundamentals.
- Task manager with priorities, weekly objectives, and balance indicators (prayer, workout, recovery).

## Tech Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Zustand for client state
- Lucide icons

## Local Run
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes
- `/` main FlowState dashboard
- `/automation` automation engineering growth dashboard

## Project Structure
- `app/` routes and layout
- `components/dashboard` header, sidebar, learning panel
- `components/schedule` scheduler helpers (legend/time)
- `components/analytics` focus heatmap
- `components/tasks` task manager
- `data/` seeded planner data
- `lib/` store, storage, time utilities
- `types/` domain models

## Persistence
Versioned local storage keys are in `lib/storage.ts`:
- `flowstate.tasks.v1`
- `flowstate.schedule.v1`
- `flowstate.roadmap.v1`
- `flowstate.learning.v1`

## Current Status
The MVP structure is in place with modular UI components, persistence primitives, and typed domain models. Next iterations can focus on drag-and-drop scheduling, richer analytics, and advanced automation planning intelligence.
