import type { ComponentType, ReactNode, SVGProps } from "react";

import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-dashed border-primary/20 bg-surface p-10 text-center sm:p-12",
        className,
      )}
    >
      {Icon ? (
        <span
          aria-hidden="true"
          className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary/15 text-primary-dark"
        >
          <Icon className="size-5" />
        </span>
      ) : null}
      <p className="mt-4 font-display text-lg tracking-tight text-text">{title}</p>
      {description ? (
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-support/70">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}
