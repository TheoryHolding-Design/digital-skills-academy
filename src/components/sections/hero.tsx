import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BRAND, HERO_IMAGE_SRC } from "@/lib/content";
import { RatingLine47 } from "@/components/sections/rating-line";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white pt-[4.5rem] pb-14 sm:pt-28 sm:pb-20 lg:pt-40 lg:pb-28"
      aria-label="Presentazione di Zero To One Academy"
    >
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-12 xl:gap-x-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[var(--color-muted-foreground)] sm:gap-4">
              <span aria-hidden className="h-px w-8 shrink-0 bg-[var(--color-accent)] sm:w-10" />
              <span className="min-w-0">{BRAND.name}</span>
            </div>
            <h1 className="display mt-6 text-balance text-[clamp(2rem,8vw,5.25rem)] leading-[1.02] text-[var(--color-ink)] sm:mt-10">
              {BRAND.heroTitleLine1}
              <br />
              <span className="text-[var(--color-accent)]">{BRAND.heroTitleLine2}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[var(--color-foreground)] sm:mt-10 sm:text-lg lg:text-xl">
              Entra ora nel percorso di affiancamento sulle 10 professioni digitali più richieste e
              avvia la tua carriera online.
            </p>
            <div className="mt-8 flex flex-col gap-6 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-6">
              <a
                href="#percorsi"
                className="inline-flex h-12 min-h-12 w-full items-center justify-center gap-2 bg-[var(--color-accent)] px-7 text-[0.95rem] font-medium text-white transition-colors hover:bg-[color-mix(in_oklch,var(--color-accent)_85%,black)] sm:w-auto"
              >
                Scopri i nostri percorsi
                <ArrowRight size={16} aria-hidden />
              </a>
              <RatingLine47 className="justify-center sm:justify-start" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--color-rule)] bg-[var(--color-muted)] sm:aspect-[5/6]">
                <Image
                  src={HERO_IMAGE_SRC}
                  alt="Studenti in formazione digitale — ambiente di studio professionale"
                  fill
                  priority
                  unoptimized={HERO_IMAGE_SRC.startsWith("http")}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
