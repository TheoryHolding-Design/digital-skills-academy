import Link from "next/link";
import { BRAND, LEGAL_PAGES, NAV } from "@/lib/content";

export function SiteFooter() {
  const legalTail = `${BRAND.vatId} — ${BRAND.streetAddress}, ${BRAND.postalCode} ${BRAND.addressLocality}`;

  return (
    <footer className="border-t border-[var(--color-border)]/60">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-3 sm:px-6 sm:pt-12 sm:pb-4">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-3 md:gap-10">
          <div className="md:col-span-1">
            <Link
              href="/"
              className="inline-flex max-w-full items-center gap-2 text-base font-semibold tracking-tight"
            >
              <span
                aria-hidden
                className="grid h-7 w-7 shrink-0 place-items-center bg-[var(--color-accent)] text-white"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M4 14 L12 4 L20 14" />
                  <path d="M7 20 L12 14 L17 20" />
                </svg>
              </span>
              <span className="min-w-0 truncate sm:whitespace-normal">{BRAND.name}</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {BRAND.tagline}
            </p>
          </div>
          <FooterCol
            title="Esplora"
            items={NAV.map((n) => ({ label: n.label, href: n.href }))}
          />
          <FooterCol
            title="Informative"
            items={LEGAL_PAGES.map((p) => ({ label: p.label, href: p.href }))}
          />
        </div>

        <div className="mt-6 border-t border-[var(--color-border)]/60 pt-3 sm:mt-7 sm:pt-4">
          <p className="text-[0.65rem] leading-snug text-[var(--color-muted-foreground)] sm:text-[0.7rem]">
            © {new Date().getFullYear()} {BRAND.legalName} Tutti i diritti riservati. {legalTail}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted-foreground)]">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5 text-sm sm:mt-5 sm:space-y-3">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              className="inline-block py-0.5 text-[var(--color-foreground)]/85 transition-colors hover:text-[var(--color-foreground)]"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
