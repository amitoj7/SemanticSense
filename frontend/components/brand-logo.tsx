import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({ className, markClassName, showText = true }: { className?: string; markClassName?: string; showText?: boolean }) {
  return (
      <span className={cn("inline-flex items-center gap-3", className)}>
      <span className={cn("relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white shadow-glow ring-1 ring-white/20", markClassName)}>
        <Image src="/semanticsense-logo.svg" alt="" width={88} height={88} className="h-full w-full object-cover" priority />
      </span>
      {showText ? <span className="font-display text-[1.05rem] font-semibold tracking-normal">SemanticSense</span> : null}
    </span>
  );
}
