import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium", className)}>
      {children}
    </span>
  );
}

