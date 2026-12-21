interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  bordered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: Tag = "h2",
  align = "left",
  bordered = false,
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const headingSize =
    Tag === "h1"
      ? "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15]"
      : Tag === "h2"
        ? "text-2xl sm:text-3xl leading-[1.2]"
        : "text-xl sm:text-2xl leading-[1.25]";

  return (
    <div
      className={`max-w-3xl ${alignment} ${
        bordered ? "border-b editorial-rule pb-6" : ""
      } ${className}`.trim()}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
          {eyebrow}
        </p>
      ) : null}
      <Tag className={`font-display font-medium text-espresso ${headingSize}`}>
        {title}
      </Tag>
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
