import Image from "next/image";
import { Calendar } from "lucide-react";
import { TUTOR_IMAGE_SRC } from "@/lib/content";

export function TutorGuide() {
  return (
    <section
      id="tutor"
      className="border-b border-[var(--color-rule)] bg-white px-4 py-16 sm:px-6 sm:py-24 md:py-32"
      aria-label="Orientamento con un tutor"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Consulenza di orientamento
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.65rem,5vw,2.85rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-[var(--color-ink)]">
            Non sai quale percorso scegliere? Fatti guidare da un nostro tutor.
          </h2>
          <p className="mt-8 max-w-2xl text-pretty leading-relaxed text-[var(--color-foreground)] md:text-lg md:leading-[1.6]">
            Parla con un esperto, gratis e senza vincoli. Analizzeremo insieme il
            tuo punto di partenza, i tuoi obiettivi e ti indicheremo il percorso
            che fa davvero al caso tuo. Scegli un orario e blocca la tua call.
          </p>
          <div className="mt-12">
            <a
              href="#prenota-call"
              className="inline-flex h-12 min-h-12 w-full items-center justify-center gap-2 bg-[var(--color-accent)] px-8 text-sm font-medium text-white transition-colors hover:bg-[color-mix(in_oklch,var(--color-accent)_85%,black)] sm:w-auto"
            >
              <Calendar size={16} aria-hidden />
              Prenota una call
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden border border-[var(--color-rule)] bg-[var(--color-muted)] lg:justify-self-end">
          <Image
            src={TUTOR_IMAGE_SRC}
            alt="Consulenza orientamento — professionista al lavoro (foto stock Unsplash)"
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 360px"
          />
        </div>
      </div>
    </section>
  );
}
