import { usePlannerStore } from "@/lib/store";

export function LearningPanel() {
  const { learning } = usePlannerStore();
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
      <h3 className="mb-3 font-semibold">AI Workflow Learning Tracker</h3>
      <div className="space-y-2">
        {learning.map((item) => (
          <div key={item.id}>
            <div className="flex justify-between text-xs"><span>{item.title}</span><span>{item.progress}%</span></div>
            <div className="h-1.5 rounded bg-zinc-800"><div className="h-full rounded bg-cyan-400" style={{ width: `${item.progress}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
