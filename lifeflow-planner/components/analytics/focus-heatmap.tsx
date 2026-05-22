"use client";

export function FocusHeatmap({ scores }: { scores: number[] }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium">Focus Heatmap</p>
      <div className="grid grid-cols-7 gap-1">
        {scores.map((score, i) => (
          <div
            key={i}
            className="h-5 rounded motion-reduce:transition-none"
            style={{ backgroundColor: `rgba(99,102,241,${0.2 + score / 120})` }}
            aria-label={`Focus ${score}`}
          />
        ))}
      </div>
    </div>
  );
}
