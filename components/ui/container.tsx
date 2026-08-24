import type { ElementType, HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

export function Container({ as: Tag = "div", className, ...rest }: ContainerProps) {
  return <Tag className={cn("container", className)} {...rest} />;
}
