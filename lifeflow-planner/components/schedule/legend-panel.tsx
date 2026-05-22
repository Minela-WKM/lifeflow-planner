import { categoryConfig } from "@/data/mock-data";

export function LegendPanel() {
  return (
    <div className="mb-3 flex flex-wrap gap-2 text-[11px]">
      {Object.entries(categoryConfig).map(([key, val]) => (
        <span key={key} className="rounded-full border border-white/10 px-2 py-1 text-zinc-300">
          {val.label}
        </span>
      ))}
    </div>
  );
}
