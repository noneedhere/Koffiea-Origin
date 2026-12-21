"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}/`;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { key: "home", label: dict.nav.home, path: "/" },
    { key: "learn", label: dict.nav.learn, path: "/learn" },
    { key: "origins", label: dict.nav.origins, path: "/origins" },
    { key: "about", label: dict.nav.about, path: "/about" },
    { key: "references", label: dict.nav.references, path: "/references" },
  ] as const;

  const isRouteActive = (itemPath: string) => {
    const localized = localizePath(locale, itemPath);
    const cleanCurrent = pathname.endsWith("/") ? pathname : `${pathname}/`;
    if (itemPath === "/") {
      return cleanCurrent === localized;
    }
    return cleanCurrent === localized || cleanCurrent.startsWith(localized);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b editorial-rule bg-bg-page/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          <Link
            href={localizePath(locale, "/")}
            className="rounded-sm focus-visible:outline-offset-4"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark />
          </Link>

          {/* Desktop 5-Item Primary Navigation */}
          <nav
            aria-label={dict.a11y.mainNavigation}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.key}
                  href={localizePath(locale, item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm transition-colors ${
                    active
                      ? "font-semibold text-espresso"
                      : "font-normal text-ink-muted hover:text-espresso"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-[1.15rem] h-[2px] bg-terracotta sm:-bottom-[1.4rem]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Language Switcher + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LanguageSwitcher
                currentLocale={locale}
                ariaLabel={dict.a11y.languageSwitcher}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={
                mobileOpen ? dict.a11y.closeMenu : dict.a11y.openMenu
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-deep-coffee/20 bg-soft-white text-espresso transition-colors hover:bg-bg-subtle md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-panel"
          className="border-t editorial-rule bg-soft-white md:hidden"
        >
          <Container className="py-5">
            <nav
              aria-label={dict.a11y.mobileNavigation}
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => {
                const active = isRouteActive(item.path);
                return (
                  <Link
                    key={item.key}
                    href={localizePath(locale, item.path)}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-base transition-colors ${
                      active
                        ? "bg-bg-subtle font-semibold text-espresso"
                        : "text-ink-secondary hover:bg-bg-page hover:text-espresso"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-terracotta"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex items-center justify-between border-t editorial-rule pt-4">
              <span className="text-xs font-medium tracking-wider uppercase text-ink-muted">
                {dict.a11y.languageSwitcher}
              </span>
              <LanguageSwitcher
                currentLocale={locale}
                ariaLabel={dict.a11y.languageSwitcher}
                onSelect={() => setMobileOpen(false)}
              />
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
