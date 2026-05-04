import { ADMISSION_STEPS, CANDIDATURA_MAILTO } from "@/lib/content";
import { RatingLine47 } from "@/components/sections/rating-line";

export function AdmissionProcess() {
  return (
    <section
      id="ammissione"
      className="border-y border-[var(--color-rule)] bg-white px-4 py-16 sm:px-6 sm:py-24 md:py-32"
      aria-label="Processo di ammissione"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 border-b border-[var(--color-rule)] pb-12 md:grid-cols-[1fr_1.4fr] md:items-end md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Il processo di ammissione
            </p>
            <h2 className="mt-4 text-balance text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-[var(--color-ink)]">
              Come entrare nel percorso
            </h2>
          </div>
          <p className="text-pretty leading-relaxed text-[var(--color-muted-foreground)] md:text-lg">
            La nostra missione è trasformarti nel professionista che il mercato
            sta cercando davvero. Proprio per questo i posti sono limitati:
            vogliamo dedicare a ogni studente l’attenzione che merita. Vuoi
            entrare a far parte del nostro percorso? Ecco come si fa.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-[var(--color-rule)] bg-[var(--color-rule)] md:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_STEPS.map((s) => (
            <li
              key={s.step}
              className="flex flex-col gap-4 bg-white p-6 sm:gap-5 sm:p-8 md:p-10"
            >
              <span className="text-3xl font-semibold tabular-nums text-[var(--color-accent)]">
                {s.step}
              </span>
              <h3 className="text-balance text-lg font-semibold leading-snug text-[var(--color-ink)] md:text-xl">
                {s.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-[var(--color-muted-foreground)] md:text-[0.95rem]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-stretch justify-between gap-6 border-t border-[var(--color-rule)] pt-10 sm:mt-16 sm:gap-8 sm:pt-12 md:flex-row md:items-center">
          <RatingLine47 className="justify-center md:justify-start" />
          <a
            href={CANDIDATURA_MAILTO}
            className="inline-flex h-12 min-h-12 w-full items-center justify-center bg-[var(--color-accent)] px-10 text-sm font-medium text-white transition-colors hover:bg-[color-mix(in_oklch,var(--color-accent)_85%,black)] md:w-auto md:shrink-0"
          >
            Candidati ora
          </a>
        </div>
      </div>
    </section>
  );
}
