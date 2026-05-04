"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isDev = process.env.NODE_ENV === "development";
  const detail =
    isDev && error.message
      ? error.message
      : "Errore durante il rendering. In locale esegui «npm run dev» e controlla il terminale; in produzione i log del server mostrano il dettaglio usando il codice sotto.";

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col justify-center gap-6 px-6 py-24 text-center">
      <h1 className="text-lg font-semibold text-[var(--color-ink)]">Qualcosa non ha funzionato</h1>
      <p className="text-sm text-[var(--color-muted-foreground)]">{detail}</p>
      {error.digest ? (
        <p className="font-mono text-xs text-[var(--color-muted-foreground)]">
          Codice riferimento: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="mx-auto inline-flex h-11 items-center bg-[var(--color-accent)] px-6 text-sm font-medium text-white"
      >
        Riprova
      </button>
    </div>
  );
}
