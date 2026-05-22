export type WeekDay = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type ScheduleCategory =
  | "deep-work"
  | "automation"
  | "ai-learning"
  | "project"
  | "prayer"
  | "sport"
  | "babysitting"
  | "networking"
  | "cybersecurity"
  | "recovery"
  | "planning";

export type FocusType = "deep" | "creative" | "admin" | "learning";

export type ScheduleBlock = {
  id: string;
  title: string;
  category: ScheduleCategory;
  day: WeekDay;
  start: string;
  end: string;
  description?: string;
  completed?: boolean;
  focusLevel?: number;
  focusType?: FocusType;
  energyLevel?: "low" | "medium" | "high";
};
