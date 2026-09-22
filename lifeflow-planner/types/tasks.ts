export type TaskPriority = "low" | "medium" | "high";
export type RecurringRule = "daily" | "weekly";

export type Task = {
  id: string;
  title: string;
  priority: TaskPriority;
  done: boolean;
  recurring?: RecurringRule;
};

export type WeeklyObjective = {
  id: string;
  title: string;
  progress: number;
  dueDay?: string;
};
