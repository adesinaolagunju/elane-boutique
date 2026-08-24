import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type BadgeProps = HTMLAttributes<HTMLSpanElement>;

export function Badge({ className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-secondary/50 bg-secondary/15 px-3 py-1 text-xs font-medium tracking-[0.12em] text-primary uppercase",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
