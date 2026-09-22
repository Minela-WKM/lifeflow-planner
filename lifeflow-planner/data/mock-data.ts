import type {
  LearningTrack,
  RoadmapStage,
  ScheduleBlock,
  ScheduleCategory,
  Task,
} from "@/types";

export const categoryConfig: Record<
  ScheduleCategory,
  { label: string; color: string; icon: string }
> = {
  "deep-work": { label: "Deep Work", color: "indigo", icon: "Brain" },
  automation: { label: "Automation", color: "cyan", icon: "Bot" },
  "ai-learning": { label: "AI Learning", color: "fuchsia", icon: "Sparkles" },
  project: { label: "Project", color: "emerald", icon: "FolderKanban" },
  prayer: { label: "Prayer", color: "amber", icon: "HandsPraying" },
  sport: { label: "Sport", color: "rose", icon: "Dumbbell" },
  babysitting: { label: "Babysitting", color: "orange", icon: "Baby" },
  networking: { label: "Networking", color: "violet", icon: "Users" },
  cybersecurity: { label: "Cybersecurity", color: "sky", icon: "Shield" },
  recovery: { label: "Recovery", color: "lime", icon: "Leaf" },
  planning: { label: "Planning", color: "zinc", icon: "CalendarCheck2" },
};

export const scheduleBlocks: ScheduleBlock[] = [
  { id: "m1", title: "Prayer + Wake Up", category: "prayer", day: "Mon", start: "06:00", end: "06:20" },
  { id: "m2", title: "Breakfast", category: "recovery", day: "Mon", start: "06:20", end: "06:40" },
  { id: "m3", title: "Deep Work 1 (Development / Python)", category: "deep-work", day: "Mon", start: "06:40", end: "08:10", focusLevel: 5, energyLevel: "high", focusType: "deep" },
  { id: "m4", title: "Deep Work 2 (Automation Practice)", category: "automation", day: "Mon", start: "08:30", end: "10:00", focusLevel: 4, focusType: "deep" },
  { id: "m5", title: "AI Learning / Prompt Engineering", category: "ai-learning", day: "Mon", start: "10:00", end: "11:00", focusType: "learning" },
  { id: "m6", title: "Coding Project", category: "project", day: "Mon", start: "11:00", end: "12:00" },
  { id: "m7", title: "Prayer + Lunch", category: "prayer", day: "Mon", start: "12:00", end: "13:00" },
  { id: "m8", title: "Main Project Session", category: "project", day: "Mon", start: "13:00", end: "15:00" },
  { id: "m9", title: "Recovery / Light Review", category: "recovery", day: "Mon", start: "15:00", end: "16:00" },
  { id: "m10", title: "Cybersecurity Fundamentals", category: "cybersecurity", day: "Mon", start: "16:00", end: "17:00" },
  { id: "m11", title: "Networking / LinkedIn / Portfolio", category: "networking", day: "Mon", start: "18:00", end: "19:30" },
  { id: "m12", title: "Review / Planning", category: "planning", day: "Mon", start: "21:00", end: "22:00" },
  { id: "m13", title: "Sport", category: "sport", day: "Mon", start: "22:00", end: "23:00" },

  { id: "t1", title: "Prayer + Wake Up", category: "prayer", day: "Tue", start: "06:00", end: "06:20" },
  { id: "t2", title: "Deep Work 1", category: "deep-work", day: "Tue", start: "06:40", end: "08:10", focusType: "deep" },
  { id: "t3", title: "Automation Practice", category: "automation", day: "Tue", start: "08:30", end: "10:00", focusType: "deep" },
  { id: "t4", title: "Babysitting", category: "babysitting", day: "Tue", start: "16:30", end: "21:00" },

  { id: "f1", title: "Prayer + Wake Up", category: "prayer", day: "Fri", start: "06:00", end: "06:20" },
  { id: "f2", title: "Deep Work 1", category: "deep-work", day: "Fri", start: "06:40", end: "08:10", focusType: "deep" },
  { id: "f3", title: "Babysitting", category: "babysitting", day: "Fri", start: "16:30", end: "21:00" },

  { id: "s1", title: "Light Deep Work", category: "deep-work", day: "Sat", start: "07:00", end: "09:00", focusType: "deep" },
  { id: "s2", title: "AI Tools Exploration", category: "ai-learning", day: "Sat", start: "19:00", end: "20:30", focusType: "learning" },

  { id: "su1", title: "Deep Work", category: "deep-work", day: "Sun", start: "07:00", end: "09:00", focusType: "deep" },
  { id: "su2", title: "Weekly Planning", category: "planning", day: "Sun", start: "10:00", end: "11:00" },
  { id: "su3", title: "Learning Review", category: "ai-learning", day: "Sun", start: "11:00", end: "12:00", focusType: "learning" },
];

export const defaultTasks: Task[] = [
  { id: "t1", title: "2h Python automation", priority: "high", done: false, recurring: "daily" },
  { id: "t2", title: "Prompt engineering drills", priority: "medium", done: false },
  { id: "t3", title: "Workout or mobility", priority: "high", done: false, recurring: "daily" },
  { id: "t4", title: "Prayer consistency check", priority: "high", done: false, recurring: "daily" },
];

export const roadmap: RoadmapStage[] = [
  { id: 1, title: "Development Foundations", progress: 72, currentFocus: "TypeScript + clean architecture", requiredSkills: ["TypeScript", "Testing", "Git"], milestones: ["Build 3 portfolio apps"] },
  { id: 2, title: "Automation Skills", progress: 48, currentFocus: "Python scripts + APIs", requiredSkills: ["Python", "REST APIs", "n8n"], milestones: ["Automate 5 workflows"] },
  { id: 3, title: "AI Workflow Engineering", progress: 36, currentFocus: "Agentic workflow design", requiredSkills: ["Prompting", "AI tooling", "Evaluation"], milestones: ["Deliver AI assistant MVP"] },
  { id: 4, title: "Intelligent Automation Systems", progress: 22, currentFocus: "RPA + orchestration", requiredSkills: ["RPA", "Queueing", "Reliability"], milestones: ["Production-ready pipeline"] },
  { id: 5, title: "Cybersecurity + AI Integration", progress: 18, currentFocus: "Secure automation", requiredSkills: ["Linux", "OWASP", "IAM"], milestones: ["Security baseline for all projects"] },
];

export const learningTracks: LearningTrack[] = [
  { id: "python", title: "Python automation", progress: 52, completed: false, notes: "Automate filesystem, web, and data tasks." },
  { id: "apis", title: "APIs", progress: 45, completed: false, notes: "REST auth, pagination, retries, rate limits." },
  { id: "ai-tools", title: "AI tools", progress: 40, completed: false, notes: "Model selection, eval, orchestration." },
  { id: "n8n", title: "n8n workflows", progress: 34, completed: false },
  { id: "zapier-make", title: "Zapier/Make concepts", progress: 28, completed: false },
  { id: "rpa", title: "RPA concepts", progress: 22, completed: false },
  { id: "prompt-eng", title: "Prompt Engineering", progress: 57, completed: false },
  { id: "ai-coding", title: "AI-assisted coding", progress: 62, completed: false },
  { id: "cyber-basics", title: "Cybersecurity basics", progress: 31, completed: false },
];
