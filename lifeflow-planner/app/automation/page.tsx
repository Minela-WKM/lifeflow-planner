import { learningTracks } from "@/data/mock-data";

const timeline = ["3 months", "4 months", "4 months", "5 months", "3 months", "4 months", "5 months", "4 months"];

export default function AutomationPage() {
  return (
    <main className="min-h-screen bg-[#09090b] p-6 text-zinc-100 md:p-10">
      <h1 className="mb-2 text-3xl font-bold">Automation Engineering Dashboard</h1>
      <p className="mb-6 text-zinc-400">Skill growth map for internationally competitive AI automation engineering.</p>
      <section className="grid gap-4 md:grid-cols-2">
        {learningTracks.slice(0, 8).map((item, idx) => (
          <article key={item.id} className="rounded-xl border border-white/10 bg-zinc-900/70 p-4">
            <div className="mb-1 flex justify-between"><h2 className="font-semibold">{item.title}</h2><span className="text-xs text-zinc-400">{item.progress}%</span></div>
            <p className="mb-2 text-xs text-zinc-400">Recommended project: Build a practical mini workflow in this domain.</p>
            <p className="text-xs text-zinc-300">Estimated mastery timeline: {timeline[idx]}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
