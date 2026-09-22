"use client";
import { useEffect, useState } from "react";

export function CurrentTimeIndicator() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  return <p className="mb-2 text-xs text-emerald-300">Current time: {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>;
}
