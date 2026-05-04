import { REVIEW_QUOTES } from "@/lib/content";

function Row() {
  const items = [...REVIEW_QUOTES, ...REVIEW_QUOTES, ...REVIEW_QUOTES];
  return (
    <>
      {items.map((q, i) => (
        <span
          key={`${i}-${q.text.slice(0, 24)}`}
          className="inline-flex shrink-0 items-center px-8"
        >
          <span className="max-w-[min(90vw,520px)] text-sm leading-relaxed text-[var(--color-foreground)] md:text-base">
            {q.text}
          </span>
          <span
            aria-hidden
            className="mx-6 h-1 w-1 shrink-0 bg-[var(--color-border)] sm:mx-10"
          />
        </span>
      ))}
    </>
  );
}

export function ReviewsMarquee() {
  return (
    <div
      className="border-y border-[var(--color-rule)] bg-[var(--color-paper)] py-6"
      aria-label="Recensioni studenti"
    >
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
