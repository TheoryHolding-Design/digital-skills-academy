import { ReviewsMarquee } from "@/components/sections/reviews-marquee";

export function StudentVoices() {
  return (
    <section
      aria-label="Recensioni studenti"
      className="bg-[var(--color-paper)]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 md:pt-28">
        <header className="border-b border-[var(--color-rule)] pb-8 sm:pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Recensioni
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-[var(--color-ink)]">
            Cosa ne pensano i nostri studenti
          </h2>
        </header>
      </div>
      <div className="mt-8 sm:mt-12">
        <ReviewsMarquee />
      </div>
    </section>
  );
}
