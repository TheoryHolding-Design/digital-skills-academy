"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it">
      <body className="min-h-screen bg-neutral-50 px-6 py-24 text-neutral-900 antialiased">
        <div className="mx-auto max-w-md text-center">
          <h1 className="text-lg font-semibold">Errore di caricamento</h1>
          <p className="mt-3 text-sm text-neutral-600">
            {error.message || "Si è verificato un problema. Prova a ricaricare la pagina."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-8 inline-flex h-11 items-center bg-neutral-900 px-6 text-sm font-medium text-white"
          >
            Ricarica
          </button>
        </div>
      </body>
    </html>
  );
}
