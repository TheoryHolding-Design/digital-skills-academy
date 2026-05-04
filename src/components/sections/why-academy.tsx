const HIGHLIGHTS = [
  {
    n: "01",
    body: "Impari le 10 Professioni più richieste dal mercato e dalle nostre aziende partner.",
  },
  {
    n: "02",
    body: "Lezioni 100% Online che puoi frequentare nei ritagli di tempo.",
  },
] as const;

const METHOD_BLOCKS = [
  {
    n: "01",
    h: "Eventi dal vivo + una Community per creare connessioni reali",
    p: "Entri in una community selezionata di persone che condividono i tuoi stessi obiettivi. Ogni mese organizziamo eventi dal vivo per farti crescere, ampliare il tuo network e creare connessioni concrete con chi nel mercato è già operativo.",
  },
  {
    n: "02",
    h: "Consulenze, non lezioni standard",
    p: "Non un programma standard, ma una strategia costruita su di te. Consulenze individuali con professionisti che applicano ogni giorno sul campo le competenze che imparerai: analizziamo il tuo profilo, definiamo insieme la direzione giusta e ti guidiamo nelle scelte che contano davvero.",
  },
  {
    n: "03",
    h: "Affiancamento reale, dall’inizio alla fine",
    p: "Un tutor personale dedicato ti segue passo dopo passo, dall’inizio alla fine del percorso. In più accedi a live private di formazione riservate ai membri: non sei mai solo davanti a uno schermo, c’è sempre qualcuno pronto a guidarti e correggere la rotta.",
  },
  {
    n: "04",
    h: "Impari da chi applica queste competenze ogni giorno",
    p: "Ad affiancarti nell’acquisire le competenze digitali non hai dei semplici coach, ma manager e dirigenti d’azienda che quelle competenze le applicano sul campo tutti i giorni.",
  },
  {
    n: "05",
    h: "Competenze reali su progetti reali",
    p: "Non perdi tempo in teoria, o in informazioni accademiche non applicabili. Impari esclusivamente quello che ogni giorno il mercato ricerca. Il Risultato? Da qui a 4 settimane potresti già aver avviato la tua carriera online.",
  },
  {
    n: "06",
    h: "Sei costantemente affiancato",
    p: "Non vieni mai lasciato solo. Dall’inizio alla fine del percorso hai un tutor personale dedicato, consulenze individuali con i nostri esperti, eventi mensili a cui partecipare e live di formazione private riservate ai membri.",
  },
  {
    n: "07",
    h: "Strategia, non solo formazione",
    p: "Oltre a insegnarti il «cosa» e il «come», ti aiutiamo a capire il «dove» e il «quando». Ti guidiamo nelle scelte strategiche: quale specializzazione è più adatta a te, in quale settore posizionarti, come differenziarti dalla concorrenza. Lo stesso tipo di consulenza che le aziende pagano migliaia di euro per ottenere.",
  },
] as const;

export function WhyAcademy() {
  return (
    <section
      id="perche"
      className="bg-[var(--color-paper)] px-4 py-16 sm:px-6 sm:py-24 md:py-32"
      aria-label="Perché scegliere Zero To One Academy"
    >
      <div className="mx-auto max-w-7xl">
        <header className="border-b border-[var(--color-rule)] pb-8 sm:pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Perché sceglierci
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.75rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-[var(--color-ink)]">
            Perché formarsi con Zero To One Academy
          </h2>
        </header>

        {/* Highlights */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-[var(--color-rule)] bg-[var(--color-rule)] sm:mt-12 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.n}
              className="flex flex-col gap-4 bg-white p-6 sm:p-8 md:p-10"
            >
              <span className="text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                {h.n}
              </span>
              <p className="text-pretty text-base font-semibold leading-snug text-[var(--color-ink)] md:text-[1.15rem] md:leading-snug">
                {h.body}
              </p>
            </div>
          ))}
          <div className="flex flex-col gap-4 bg-white p-6 sm:p-8 md:p-10">
            <span className="text-xs font-semibold tabular-nums text-[var(--color-accent)]">
              03
            </span>
            <p className="text-pretty text-base font-semibold leading-snug text-[var(--color-ink)] md:text-[1.15rem]">
              4.6/5 di valutazione secondo le nostre 123 valutazioni.
            </p>
          </div>
        </div>

        {/* Method intro */}
        <div className="mt-16 max-w-4xl sm:mt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Il metodo
          </p>
          <h3 className="mt-4 text-balance text-[clamp(1.5rem,4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[var(--color-ink)]">
            Molto più di un semplice corso
          </h3>
          <p className="mt-6 text-pretty leading-relaxed text-[var(--color-foreground)] md:text-lg md:leading-[1.6]">
            Ma soprattutto perché: non è un semplice corso. È un&apos;esperienza
            formativa senza precedenti dove incluso nell&apos;offerta formativa
            hai:
          </p>
        </div>

        {/* Method grid */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-[var(--color-rule)] bg-[var(--color-rule)] sm:mt-12 md:grid-cols-2">
          {METHOD_BLOCKS.map((b) => (
            <article
              key={b.n}
              className="flex flex-col gap-4 bg-white p-6 sm:p-8 md:p-10"
            >
              <span className="text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                {b.n}
              </span>
              <h4 className="text-balance text-xl font-semibold leading-snug text-[var(--color-ink)]">
                {b.h}
              </h4>
              <p className="text-pretty leading-relaxed text-[var(--color-muted-foreground)]">
                {b.p}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
