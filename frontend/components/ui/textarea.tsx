import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn("min-h-36 w-full rounded-md border border-border bg-white p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-4 focus:ring-teal-500/10", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

