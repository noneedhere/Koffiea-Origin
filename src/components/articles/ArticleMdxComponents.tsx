import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Info } from "lucide-react";
import { slugifyHeading } from "@/lib/content/articles";

function extractPlainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractPlainText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractPlainText(props?.children);
  }
  return "";
}

export function Cite({ id }: { id: string }) {
  return (
    <a
      href={`#ref-${id}`}
      className="mx-0.5 inline-flex items-center rounded-sm bg-bg-subtle px-1.5 py-0.5 align-baseline font-mono text-[0.72em] font-semibold text-coffee-brown no-underline transition-colors hover:bg-warm-sand/70 hover:text-espresso"
    >
      [{id}]
    </a>
  );
}

export function EvidenceNote({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-7 rounded-sm border border-muted-olive/35 border-l-4 border-l-muted-olive bg-soft-white p-5">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-espresso">
        <Info className="h-4 w-4 shrink-0 text-muted-olive" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="mt-2.5 text-sm leading-relaxed text-ink-secondary [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export const articleMdxComponents = {
  Cite,
  EvidenceNote,
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => {
    const id = slugifyHeading(extractPlainText(children));
    return (
      <h2
        id={id}
        className="mt-11 mb-4 scroll-mt-24 border-b editorial-rule pb-2.5 font-display text-2xl font-medium leading-snug text-espresso sm:text-[1.75rem]"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => {
    const id = slugifyHeading(extractPlainText(children));
    return (
      <h3
        id={id}
        className="mt-8 mb-3 scroll-mt-24 font-display text-xl font-medium leading-snug text-espresso"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="my-4 text-base leading-[1.8] text-ink-secondary"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-4 list-disc space-y-2 pl-6 text-base leading-[1.75] text-ink-secondary marker:text-terracotta"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-6 text-base leading-[1.75] text-ink-secondary marker:font-medium marker:text-coffee-brown"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 border-l-2 border-terracotta bg-soft-white py-3.5 pl-5 pr-4 font-display italic text-espresso/90 [&>p]:my-1"
      {...props}
    >
      {children}
    </blockquote>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-espresso" {...props}>
      {children}
    </strong>
  ),
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="font-medium text-coffee-brown underline decoration-coffee-brown/40 underline-offset-3 transition-colors hover:text-espresso"
        {...props}
      >
        {children}
      </a>
    );
  },
  table: ({ children, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-7 overflow-x-auto rounded-sm border border-deep-coffee/20 bg-soft-white">
      <table
        className="w-full min-w-[520px] border-collapse text-left text-sm"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: ComponentPropsWithoutRef<"thead">) => (
    <thead
      className="border-b border-deep-coffee/20 bg-bg-subtle/80 text-xs uppercase tracking-wider text-espresso"
      {...props}
    >
      {children}
    </thead>
  ),
  th: ({ children, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th className="px-4 py-3 font-semibold" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border-t editorial-rule px-4 py-3 align-top leading-relaxed text-ink-secondary"
      {...props}
    >
      {children}
    </td>
  ),
  hr: () => <hr className="my-10 border-t editorial-rule" />,
};
