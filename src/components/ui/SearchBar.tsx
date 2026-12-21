"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  clearLabel: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearLabel,
  className = "",
}: SearchBarProps) {
  return (
    <div className={`relative flex items-center ${className}`.trim()}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-sm border border-deep-coffee/25 bg-soft-white py-2.5 pl-10 pr-10 text-sm text-espresso placeholder:text-ink-muted/70 transition-colors focus:border-coffee-brown focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={clearLabel}
          className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-bg-subtle hover:text-espresso"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
