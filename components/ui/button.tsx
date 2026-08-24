"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "gold" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-background hover:bg-primary-dark active:bg-primary-dark",
  secondary:
    "border border-secondary bg-transparent text-primary hover:bg-secondary/15 active:bg-secondary/25",
  ghost: "text-support hover:bg-support/10 active:bg-support/15",
  gold: "bg-secondary text-support hover:bg-secondary-dark active:bg-secondary-dark",
  inverse:
    "border border-surface/50 bg-transparent text-surface hover:bg-surface/10 active:bg-surface/20",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

const HOVER_SCALE = 1.02;
const TAP_SCALE = 0.97;
const PRESS_TRANSITION = { duration: 0.15, ease: "easeOut" } as const;

const MotionLink = motion.create(Link);

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type MotionConflicts =
  "onAnimationStart" | "onAnimationEnd" | "onDragStart" | "onDragEnd" | "onDrag";

type NativeButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  keyof CommonProps | MotionConflicts
>;

type AnchorProps = Omit<
  Omit<ComponentPropsWithoutRef<typeof Link>, "href">,
  keyof CommonProps | MotionConflicts
>;

export type ButtonProps = CommonProps &
  (({ href?: undefined } & NativeButtonProps) | ({ href: string } & AnchorProps));

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth?: boolean,
  className?: string,
) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], fullWidth && "w-full", className);
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant = "primary",
      size = "md",
      fullWidth,
      className,
      children,
      href,
      ...rest
    } = props;

    return (
      <MotionLink
        href={href}
        className={buttonClasses(variant, size, fullWidth, className)}
        whileHover={{ scale: HOVER_SCALE }}
        whileTap={{ scale: TAP_SCALE }}
        transition={PRESS_TRANSITION}
        {...rest}
      >
        {children}
      </MotionLink>
    );
  }

  const { variant = "primary", size = "md", fullWidth, className, children, ...rest } = props;

  return (
    <motion.button
      className={buttonClasses(variant, size, fullWidth, className)}
      whileHover={{ scale: HOVER_SCALE }}
      whileTap={{ scale: TAP_SCALE }}
      transition={PRESS_TRANSITION}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
