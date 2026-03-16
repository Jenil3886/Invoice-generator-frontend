import React from "react";
import { cn } from "../../utils/cn";

export function Table({ className, ...props }) {
  return (
    <table className={cn("w-full border-collapse text-sm", className)} {...props} />
  );
}

export function THead({ className, ...props }) {
  return <thead className={cn("bg-slate-50 dark:bg-slate-900/60", className)} {...props} />;
}

export function TRow({ className, ...props }) {
  return <tr className={cn("border-b border-slate-100 dark:border-slate-800", className)} {...props} />;
}

export function TH({ className, ...props }) {
  return (
    <th
      className={cn(
        "px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",
        className
      )}
      {...props}
    />
  );
}

export function TD({ className, ...props }) {
  return (
    <td className={cn("px-3 py-2 text-sm text-slate-700 dark:text-slate-200", className)} {...props} />
  );
}
