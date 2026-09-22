"use client";

import { useEffect, useMemo } from "react";
import { HeaderBar } from "@/components/dashboard/header";
import { Sidebar } from "@/components/dashboard/sidebar";
import { CurrentTimeIndicator } from "@/components/schedule/current-time-indicator";
import { LegendPanel } from "@/components/schedule/legend-panel";
import { FocusHeatmap } from "@/components/analytics/focus-heatmap";
import { LearningPanel } from "@/components/dashboard/learning-panel";
import { TaskManager } from "@/components/tasks/task-manager";
import { usePlannerStore } from "@/lib/store";
import { dayNames, durationHours } from "@/lib/time";

const categoryStyles: Record<string, string> = {
  "deep-work": "bg-indigo-500/20 border-indigo-400 text-indigo-200",
  automation: "bg-cyan-500/20 border-cyan-400 text-cyan-200",
  "ai-learning": "bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200",
  project: "bg-emerald-500/20 border-emerald-400 text-emerald-200",
  prayer: "bg-amber-500/20 border-amber-400 text-amber-200",
  sport: "bg-rose-500/20 border-rose-400 text-rose-200",
  babysitting: "bg-orange-500/20 border-orange-400 text-orange-200",
  networking: "bg-violet-500/20 border-violet-400 text-violet-200",
  cybersecurity: "bg-sky-500/20 border-sky-400 text-sky-200",
  recovery: "bg-lime-500/20 border-lime-400 text-lime-200",
  planning: "bg-zinc-500/20 border-zinc-300 text-zinc-200",
};

export default function HomePage() {
  const { tasks, schedule, roadmap, initialize } = usePlannerStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  const doneCount = tasks.filter((t) => t.done).length;
  const focusScore = Math.round((doneCount / Math.max(tasks.length, 1)) * 100);
  const deepWorkHours = useMemo(
    () => schedule.filter((b) => b.category === "deep-work").reduce((acc, b) => acc + durationHours(b.start, b.end), 0),
    [schedule]
  );

  return (
    <main className="min-h-screen bg-[#09090b] p-4 text-zinc-100 md:p-10" aria-label="FlowState planner dashboard">
      <HeaderBar />
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <Sidebar />
        <div>
          <section className="mb-6 grid gap-4 md:grid-cols-5">
            <Stat title="Focus Score" value={`${focusScore}%`} />
            <Stat title="Productivity Score" value={`${Math.min(100, focusScore + 8)}%`} />
            <Stat title="Deep Work Hours" value={`${deepWorkHours.toFixed(1)}h`} />
            <Stat title="Discipline Streak" value="14 days" />
            <Stat title="Weekly Consistency" value="82%" />
          </section>

          <div className="mb-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
            <FocusHeatmap scores={[88, 76, 92, 84, 70, 65, 81]} />
          </div>

          <section className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 lg:col-span-2">
              <h2 className="mb-2 text-xl font-semibold">Weekly Scheduler</h2>
              <CurrentTimeIndicator />
              <LegendPanel />
              <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4 lg:grid-cols-7" role="grid" aria-label="Weekly schedule grid">
                {dayNames.map((d) => (
                  <div key={d} className="min-h-[320px] rounded-xl border border-white/10 bg-zinc-950 p-2">
                    <p className="mb-2 font-semibold">{d}</p>
                    <div className="space-y-2">
                      {schedule.filter((b) => b.day === d).map((b) => (
                        <article key={b.id} tabIndex={0} className={`rounded-lg border p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${categoryStyles[b.category]}`} aria-label={`${b.title} ${b.start} to ${b.end}`}>
                          <p className="font-medium">{b.title}</p>
                          <p className="text-[11px] opacity-80">{b.start} - {b.end}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <TaskManager />
              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
                <h3 className="mb-3 font-semibold">Career Roadmap</h3>
                <div className="space-y-3">
                  {roadmap.map((stage) => (
                    <div key={stage.id}>
                      <div className="flex justify-between text-sm"><span>{stage.title}</span><span>{stage.progress}%</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-zinc-800"><div className="h-full bg-indigo-400" style={{ width: `${stage.progress}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
              <LearningPanel />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4"><p className="text-sm text-zinc-400">{title}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>;
}
