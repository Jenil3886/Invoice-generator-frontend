import React from "react";
import { cn } from "../../utils/cn";

export function Label({ className, ...props }) {
  return (
    <label
      className={cn(
        "text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",
        className
      )}
      {...props}
    />
  );
}
