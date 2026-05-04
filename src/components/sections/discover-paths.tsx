import { ArrowRight, Check } from "lucide-react";
import { RatingLine47 } from "@/components/sections/rating-line";

const FEATURES = [
  { label: "100% Online" },
  { label: "Supporto 24/7" },
  { label: "Certificazione a fine Percorso" },
] as const;

/** Subito sotto le testimonianze: titolo sezione, valutazione, CTA, tre punti; poi la griglia delle 10 professioni. */
export function DiscoverPaths() {
  return (
    <section
      id="percorsi"
      className="bg-white px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-16 md:pt-20"
      aria-labelledby="percorsi-titolo"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Percorsi
        </p>
        <h2
          id="percorsi-titolo"
          className="display mt-4 text-balance text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--color-ink)]"
        >
          Scopri i nostri percorsi
        </h2>

        <div className="mt-8 flex justify-center sm:mt-10">
          <RatingLine47 className="justify-center" />
        </div>

        <div className="mt-8 sm:mt-10">
          <a
            href="#lista-professioni"
            className="inline-flex h-12 min-h-12 w-full max-w-md items-center justify-center gap-2 bg-[var(--color-accent)] px-8 text-sm font-medium text-white transition-colors hover:bg-[color-mix(in_oklch,var(--color-accent)_85%,black)] sm:mx-auto sm:w-auto sm:max-w-none sm:px-12"
          >
            Scopri i nostri percorsi
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-5xl border-t border-[var(--color-rule)] pt-12 sm:mt-14 sm:pt-14">
        <ul
          className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 md:gap-12"
          role="list"
        >
          {FEATURES.map((f) => (
            <li key={f.label} className="flex flex-col items-center text-center">
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center border-2 border-[var(--color-accent)] text-[var(--color-accent)]"
              >
                <Check size={16} strokeWidth={2.2} />
              </span>
              <span className="mt-4 max-w-[14rem] text-sm font-semibold leading-snug text-[var(--color-ink)] sm:text-[0.95rem]">
                {f.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
