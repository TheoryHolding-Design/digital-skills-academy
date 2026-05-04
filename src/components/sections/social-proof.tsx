import { Quote } from "lucide-react";
import { REVIEW_QUOTES } from "@/lib/content";

export function SocialProof() {
  return (
    <section
      className="border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-16 sm:px-6 sm:py-24 md:py-28"
      aria-label="Testimonianze sul percorso"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {REVIEW_QUOTES.map((q, i) => (
            <figure
              key={i}
              className="relative flex flex-col border border-[var(--color-rule)] bg-white p-6 sm:p-8 md:p-10"
            >
              <Quote
                size={28}
                strokeWidth={1.2}
                className="text-[var(--color-accent)]"
                aria-hidden
              />
              <blockquote className="mt-5 text-pretty text-base leading-relaxed text-[var(--color-ink)] sm:text-lg md:text-xl">
                {q.text.replace(/^"|"$/g, "")}
              </blockquote>
              <figcaption className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-muted-foreground)]">
                Studente / Studentessa
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
