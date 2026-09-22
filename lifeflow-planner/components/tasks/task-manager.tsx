import { usePlannerStore } from "@/lib/store";

export function TaskManager() {
  const { tasks, toggleTask } = usePlannerStore();
  const weeklyObjectives = [
    { id: "w1", title: "Ship one automation mini-project", progress: 60 },
    { id: "w2", title: "Complete 4 deep-work coding sessions", progress: 75 },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
      <h3 className="mb-3 font-semibold">Task Manager + Balance</h3>
      <div className="mb-4 space-y-2">
        {tasks.map((task) => (
          <label key={task.id} className="flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-2"><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /> {task.title}</span>
            <span className="rounded px-2 py-0.5 text-xs border border-white/10">{task.priority}</span>
          </label>
        ))}
      </div>
      <p className="mb-2 text-xs uppercase tracking-wider text-zinc-400">Weekly Objectives</p>
      <div className="space-y-2">
        {weeklyObjectives.map((o) => (
          <div key={o.id}>
            <div className="flex justify-between text-xs"><span>{o.title}</span><span>{o.progress}%</span></div>
            <div className="h-1.5 rounded bg-zinc-800"><div className="h-full rounded bg-emerald-400" style={{ width: `${o.progress}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <div className="rounded border border-white/10 p-2">Prayer blocks: <b>5/5</b></div>
        <div className="rounded border border-white/10 p-2">Workout: <b>4/4</b></div>
        <div className="rounded border border-white/10 p-2">Recovery risk: <b>Low</b></div>
      </div>
    </div>
  );
}
