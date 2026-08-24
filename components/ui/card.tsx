import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-primary/10 bg-surface p-6 shadow-soft",
        interactive &&
          "transition-[transform,box-shadow] duration-200 ease-out focus-within:shadow-lift hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
