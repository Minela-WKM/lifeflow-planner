"use client";

import { create } from "zustand";
import { learningTracks, roadmap, scheduleBlocks, defaultTasks } from "@/data/mock-data";
import { readStorage, storageKeys, writeStorage } from "@/lib/storage";
import type { LearningTrack, RoadmapStage, ScheduleBlock, Task } from "@/types";

type PlannerState = {
  tasks: Task[];
  schedule: ScheduleBlock[];
  roadmap: RoadmapStage[];
  learning: LearningTrack[];
  initialized: boolean;
  initialize: () => void;
  toggleTask: (id: string) => void;
};

export const usePlannerStore = create<PlannerState>((set, get) => ({
  tasks: defaultTasks,
  schedule: scheduleBlocks,
  roadmap,
  learning: learningTracks,
  initialized: false,
  initialize: () => {
    if (get().initialized) return;
    set({
      tasks: readStorage(storageKeys.tasks, defaultTasks),
      schedule: readStorage(storageKeys.schedule, scheduleBlocks),
      roadmap: readStorage(storageKeys.roadmap, roadmap),
      learning: readStorage(storageKeys.learning, learningTracks),
      initialized: true,
    });
  },
  toggleTask: (id) => {
    const next = get().tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    writeStorage(storageKeys.tasks, next);
    set({ tasks: next });
  },
}));
