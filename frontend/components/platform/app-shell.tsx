"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  ChevronLeft,
  Database,
  Gauge,
  Home,
  MessageSquareText,
  Search,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand-logo";

const nav = [
  { href: "/platform", label: "Dashboard", icon: Home },
  { href: "/platform/classification", label: "Classification", icon: BrainCircuit },
  { href: "/platform/search", label: "Semantic Search", icon: Search },
  { href: "/platform/rag", label: "RAG Chat", icon: MessageSquareText },
  { href: "/platform/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/platform/datasets", label: "Datasets", icon: Database },
  { href: "/platform/xai", label: "Explainable AI", icon: ShieldCheck },
  { href: "/platform/monitoring", label: "System Monitoring", icon: Gauge },
  { href: "/platform/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className={cn("fixed inset-y-0 left-0 z-30 border-r border-slate-200 bg-white transition-all", collapsed ? "w-[76px]" : "w-72")}>
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <Link href="/" className="flex items-center gap-3 overflow-hidden">
            <BrandLogo showText={!collapsed} markClassName="h-9 w-9 shrink-0" />
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setCollapsed((value) => !value)} aria-label="Toggle sidebar">
            <ChevronLeft className={cn("h-4 w-4 transition", collapsed && "rotate-180")} />
          </Button>
        </div>
        <nav className="space-y-1 p-3">
          {nav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
                  active ? "bg-slate-950 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                )}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed ? <span>{item.label}</span> : null}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className={cn("transition-all", collapsed ? "pl-[76px]" : "pl-72")}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-xl">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">Knowledge Intelligence OS</p>
            <h1 className="text-lg font-semibold text-slate-950">Enterprise AI Control Plane</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-md bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-700 sm:inline-flex">99.98% uptime</span>
            <Button asChild size="sm">
              <Link href="/platform/rag">Ask AI</Link>
            </Button>
          </div>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
