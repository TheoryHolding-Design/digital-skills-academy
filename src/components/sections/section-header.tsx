export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.4fr] md:items-end">
      <div>
        <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
          {eyebrow}
        </div>
        <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.015em]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-xl text-pretty text-[var(--color-muted-foreground)] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
