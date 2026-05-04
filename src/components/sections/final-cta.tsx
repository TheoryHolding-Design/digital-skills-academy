import { Calendar } from "lucide-react";
import { BRAND } from "@/lib/content";

export function FinalCta() {
  return (
    <section
      id="prenota-call"
      className="border-t border-[var(--color-rule)] bg-[var(--color-ink)] px-4 py-16 text-white sm:px-6 sm:py-24 md:py-32"
      aria-label="Prenota una call con un advisor"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color-mix(in_oklch,var(--color-accent)_70%,white)]">
            Ancora dubbi?
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.015em]">
            Prenota la call con uno dei nostri advisor.
          </h2>
          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
            Risponderà a tutte le tue domande.
          </p>
        </div>
        <div className="md:justify-self-end">
          <a
            href={`mailto:${BRAND.email}?subject=${encodeURIComponent("Richiesta call orientamento")}`}
            className="inline-flex h-12 min-h-12 w-full items-center justify-center gap-2 bg-white px-8 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-white/90 md:w-auto"
          >
            <Calendar size={16} aria-hidden />
            Prenota una call
          </a>
        </div>
      </div>
    </section>
  );
}
