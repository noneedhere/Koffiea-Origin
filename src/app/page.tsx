"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { defaultLocale, localizePath } from "@/lib/i18n/config";
import { BrandMark } from "@/components/layout/BrandMark";

export default function RootRedirectPage() {
  const router = useRouter();
  const target = localizePath(defaultLocale, "/");

  useEffect(() => {
    router.replace(target);
  }, [router, target]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <BrandMark />
      <p className="mt-5 text-sm text-ink-muted">
        Mengarahkan ke Bahasa Indonesia… / Redirecting to Indonesian…
      </p>
      <div className="mt-5 flex items-center gap-4 text-sm font-medium">
        <Link
          href={localizePath("id", "/")}
          className="text-coffee-brown underline underline-offset-4 hover:text-espresso"
        >
          Bahasa Indonesia
        </Link>
        <span aria-hidden="true" className="text-deep-coffee/30">
          |
        </span>
        <Link
          href={localizePath("en", "/")}
          className="text-coffee-brown underline underline-offset-4 hover:text-espresso"
        >
          English
        </Link>
      </div>
    </main>
  );
}
