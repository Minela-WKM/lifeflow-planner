# FlowState AI Planner — Build TODO

## 0) Foundation
- [x] Confirm Next.js 15+/App Router conventions and set base metadata/theme.
- [x] Install core deps: `lucide-react`, `zustand`, `recharts`, `framer-motion`, `react-dnd`, shadcn/ui requirements.
- [ ] Scaffold folder architecture:
  - [x] `components/dashboard`
  - [x] `components/schedule`
  - [x] `components/analytics`
  - [x] `components/tasks`
  - [x] `components/ui`
  - [x] `data`
  - [x] `lib`
  - [x] `hooks`
  - [x] `types`

## 1) Data Models (TypeScript)
- [x] Create `types/schedule.ts` with `ScheduleBlock`, categories, focus/energy types.
- [x] Create `types/tasks.ts` with daily tasks, recurring rules, weekly objectives.
- [x] Create `types/roadmap.ts` with stages, milestones, required skills.
- [x] Create `types/learning.ts` with AI workflow learning tracker types.
- [x] Create `types/analytics.ts` with focus/productivity/consistency metrics.

## 2) Seed Data
- [x] Add default weekly schedule (Mon/Wed/Thu, Tue/Fri babysitting, Sat, Sun).
- [x] Add category config map (colors, labels, lucide icons).
- [x] Add roadmap stage seeds (1→5).
- [x] Add learning tracker seeds (Python, APIs, AI tools, n8n, Zapier/Make, RPA, Prompting, AI coding, Cybersecurity).

## 3) Local Persistence + State
- [x] Implement storage helpers in `lib/storage.ts`.
- [x] Build Zustand store(s) for schedule, tasks, roadmap progress, learning tracker.
- [x] Add hydration guards for App Router client rendering.
- [x] Version storage keys (`flowstate.*.v1`).

## 4) Core UI Layout
- [x] Build `Sidebar` with navigation to Dashboard / Automation Engineering pages.
- [x] Build `Header` with date, quick actions, streak summary.
- [x] Replace default `app/page.tsx` with FlowState dashboard composition.
- [x] Add dark, premium theme tokens and polished spacing/shadows/gradients.

## 5) Weekly Scheduler
- [x] `WeeklyGrid` with day columns and hour rows (06:00→23:00).
- [x] `ScheduleCard` positioned by start/end time.
- [x] Live current-time indicator.
- [x] Legend panel with all schedule categories.
- [ ] Block editor (title/category/time/notes/focus/energy/completed).
- [ ] Drag-and-drop schedule editing with conflict checks.

## 6) Productivity + Focus Systems
- [x] Daily focus score + productivity score cards.
- [x] Discipline streak tracker.
- [x] Deep work tracker (hours and sessions).
- [x] Weekly consistency score.
- [x] Focus heatmap visualization.

## 7) Career + Learning Panels
- [x] Career Roadmap panel with stage progress, milestones, focus.
- [x] AI Workflow Learning Tracker with progress + notes + completion states.
- [x] Automation Engineering dashboard page (`/automation`) with categories, projects, skill level, mastery timeline.

## 8) Tasks + Balance
- [x] Task manager with daily tasks + weekly objectives + priorities + recurring tasks.
- [x] Prayer blocks and workout tracking integrated in schedule and metrics.
- [x] Recovery/burnout prevention indicators.

## 9) Quality, Accessibility, and Performance
- [x] Keyboard navigable interactions.
- [x] ARIA labels and color contrast checks.
- [x] Responsive behavior for laptop/tablet/mobile.
- [x] Smooth animations and reduced-motion safety.

## 10) Docs + Finalization
- [x] Rewrite README for setup, architecture, and feature usage.
- [x] Verify `npm install` and `npm run dev` work cleanly.
- [x] Run lint/build and fix issues.
- [x] Final UX pass and polish.
