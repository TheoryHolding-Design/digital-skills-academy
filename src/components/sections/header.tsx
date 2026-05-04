"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { BRAND, CANDIDATURA_MAILTO, NAV } from "@/lib/content";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[border-color,background] duration-300",
        scrolled
          ? "bg-white border-b border-[var(--color-rule)]"
          : "bg-white border-b border-transparent",
      )}
    >
      <div className="container-x flex h-14 min-h-14 items-center justify-between gap-3 sm:h-16 sm:min-h-16 lg:h-20 lg:min-h-20 lg:gap-8">
        <Link
          href="/"
          aria-label={`${BRAND.name} — homepage`}
          className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-initial"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center bg-[var(--color-accent)] text-white sm:h-9 sm:w-9"
          >
            <svg viewBox="0 0 32 32" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M4 22 L16 6 L28 22" />
              <path d="M9 26 L16 18 L23 26" />
            </svg>
          </span>
          <span className="min-w-0 flex flex-col leading-tight">
            <span className="truncate text-[0.875rem] font-semibold tracking-tight text-[var(--color-ink)] sm:text-[0.95rem]">
              {BRAND.name}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted-foreground)] sm:block">
              Formazione digitale · Affiancamento
            </span>
          </span>
        </Link>

        <nav aria-label="Principale" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="whitespace-nowrap px-3 py-2 text-[0.9rem] font-medium tracking-tight text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)] xl:px-4"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={CANDIDATURA_MAILTO}
            className="inline-flex h-10 items-center gap-1.5 bg-[var(--color-accent)] px-3 text-xs font-medium text-white transition-colors hover:bg-[color-mix(in_oklch,var(--color-accent)_85%,black)] sm:gap-2 sm:px-5 sm:text-sm"
          >
            <span className="hidden sm:inline">Candidati ora</span>
            <span className="inline sm:hidden">Candidati</span>
            <ArrowRight size={14} aria-hidden className="hidden sm:block" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-[var(--color-rule)] text-[var(--color-ink)] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="site-mobile-nav"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="site-mobile-nav"
          className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-white px-4 pb-10 pt-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:top-16 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigazione"
        >
          <nav aria-label="Principale mobile" className="flex flex-col border-t border-[var(--color-rule)]">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="border-b border-[var(--color-rule)] py-4 text-base font-medium text-[var(--color-ink)] active:bg-[var(--color-paper)]"
                onClick={() => setMenuOpen(false)}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
