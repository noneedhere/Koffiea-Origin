import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`editorial-card rounded-sm px-6 py-10 text-center sm:px-10 ${className}`.trim()}
    >
      {icon ? (
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-bg-subtle text-coffee-brown">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-lg font-medium text-espresso">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
