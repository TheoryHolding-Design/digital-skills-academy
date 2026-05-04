import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-label="Domande frequenti"
      className="relative bg-white px-4 py-20 sm:px-6 sm:py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <header className="border-b border-[var(--color-rule)] pb-8 sm:pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            FAQ
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-[var(--color-ink)]">
            Domande? Magari ti abbiamo già risposto
          </h2>
        </header>

        <div className="mx-auto mt-8 max-w-4xl divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] sm:mt-12">
          {FAQS.map((f, i) => (
            <details key={f.q} className="border-0 bg-transparent">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium tracking-tight text-[var(--color-ink)] marker:content-none [&::-webkit-details-marker]:hidden sm:gap-6 sm:py-7 sm:text-lg">
                <span className="flex min-w-0 items-baseline gap-4">
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{f.q}</span>
                </span>
                <span
                  aria-hidden
                  className="faq-chevron grid h-9 w-9 shrink-0 place-items-center border border-[var(--color-rule)] text-[var(--color-muted-foreground)] transition-[transform,border-color,color] duration-300 ease-[var(--ease-magnetic)]"
                >
                  <Plus size={16} />
                </span>
              </summary>
              <div className="pb-5 pl-0 pr-2 sm:pl-10 sm:pr-12">
                <p className="text-pretty text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
                  {f.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
