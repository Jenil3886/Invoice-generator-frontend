import React from "react";
import { cn } from "../../utils/cn";

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600",
        className
      )}
      {...props}
    />
  );
}
