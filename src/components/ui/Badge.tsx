import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "terracotta" | "olive" | "outline";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-bg-subtle text-deep-coffee border border-deep-coffee/15",
  terracotta: "bg-terracotta/12 text-coffee-brown border border-terracotta/30",
  olive: "bg-muted-olive/12 text-espresso border border-muted-olive/30",
  outline: "bg-transparent text-ink-muted border border-deep-coffee/25",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium tracking-wide uppercase ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
