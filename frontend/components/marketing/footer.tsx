import { Heart } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <BrandLogo markClassName="h-9 w-9" />
        <p className="flex items-center gap-2 text-sm text-slate-600">
          Made with <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> by Amitoj Singh, 2026
        </p>
      </div>
    </footer>
  );
}

