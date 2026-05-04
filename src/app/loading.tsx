export default function Loading() {
  return (
    <div className="min-h-screen px-6 pt-32 pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="h-6 w-72 rounded-full bg-[var(--color-muted)]" />
            <div className="space-y-4">
              <div className="h-14 w-full rounded-lg bg-[var(--color-muted)]" />
              <div className="h-14 w-5/6 rounded-lg bg-[var(--color-muted)]" />
              <div className="h-14 w-3/4 rounded-lg bg-[var(--color-muted)]" />
            </div>
            <div className="h-5 w-2/3 rounded-md bg-[var(--color-muted)]" />
            <div className="flex gap-3">
              <div className="h-12 w-44 rounded-full bg-[var(--color-muted)]" />
              <div className="h-12 w-44 rounded-full bg-[var(--color-muted)]" />
            </div>
          </div>
          <div className="aspect-square w-full border border-[var(--color-border)] bg-[var(--color-muted)]" />
        </div>
        <div className="mt-24 grid grid-cols-12 gap-5">
          <div className="col-span-12 h-96 border border-[var(--color-border)] bg-[var(--color-muted)] md:col-span-6" />
          <div className="col-span-12 h-96 border border-[var(--color-border)] bg-[var(--color-muted)] md:col-span-6" />
          <div className="col-span-12 h-44 border border-[var(--color-border)] bg-[var(--color-muted)] md:col-span-6" />
          <div className="col-span-12 h-44 border border-[var(--color-border)] bg-[var(--color-muted)] md:col-span-6" />
        </div>
      </div>
    </div>
  );
}
