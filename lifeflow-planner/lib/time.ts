export const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function durationHours(start: string, end: string) {
  return (toMinutes(end) - toMinutes(start)) / 60;
}
