import { cn } from "@/lib/utils";

export function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded-full bg-slate-100", className)}>
      <div className="h-full rounded-full bg-gradient-to-r from-teal-400 via-sky-400 to-violet-500 transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

