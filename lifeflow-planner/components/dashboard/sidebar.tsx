"use client";
import Link from "next/link";
import { Home, Rocket } from "lucide-react";
export function Sidebar() { return <aside className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4"><p className="mb-4 text-xs uppercase tracking-widest text-zinc-400">FlowState</p><nav className="space-y-2 text-sm"><Link href="/" className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-2"><Home size={16} /> Dashboard</Link><Link href="/automation" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-zinc-800"><Rocket size={16} /> Automation</Link></nav></aside>; }
