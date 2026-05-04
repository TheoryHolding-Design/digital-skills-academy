/** ID percorsi (ordine = 1…10 come da programma) */
export const PERCORSO_IDS = [
  "venditore",
  "project-manager",
  "social-media-manager",
  "videomaker",
  "web-designer",
  "advertiser",
  "personal-trainer",
  "graphic-designer",
  "fotografo",
  "copywriter",
] as const;

export type CourseId = (typeof PERCORSO_IDS)[number];

export const BRAND = {
  name: "Zero To One Academy",
  /** Sottotitolo hero — due righe gestite in UI */
  heroTitleLine1: "Acquisisci oggi",
  heroTitleLine2: "le competenze digitali del domani",
  tagline:
    "Percorsi di affiancamento sulle professioni digitali più richieste dal mercato.",
  url: "https://zerotooneacademy.it",
  email: "info@zerotooneacademy.it",
  phone: "+39 0585 000000",
  city: "Massa",
  legalName: "M.D.S. S.r.l.",
  vatId: "01104490451",
  streetAddress: "Via Marina Vecchia, 448/B",
  postalCode: "54100",
  addressLocality: "Massa",
} as const;

export const CANDIDATURA_MAILTO = `mailto:${BRAND.email}?subject=${encodeURIComponent("Candidatura")}`;

/**
 * Foto da Unsplash (licenza Unsplash — uso consentito; attribuzione facoltativa).
 * Per asset propri: sostituisci l’URL con un path in `/public` (es. `/hero.jpg`).
 */
const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

/** Hero — studenti in formazione / studio di gruppo */
export const HERO_IMAGE_SRC = U("photo-1523240795612-9a054b0db644", 1200);

/** Sezione tutor — professionista in contesto consulenza / ufficio */
export const TUTOR_IMAGE_SRC = U("photo-1573496359142-b8d87734a5a2", 960);

export const NAV = [
  { href: "#percorsi", label: "Percorsi" },
  { href: "#tutor", label: "Tutor" },
  { href: "#perche", label: "Perché noi" },
  { href: "#ammissione", label: "Ammissione" },
  { href: "#faq", label: "FAQ" },
  { href: CANDIDATURA_MAILTO, label: "Candidati" },
] as const;

/** Link pagine legali — sostituire href quando disponibili */
export const LEGAL_PAGES = [
  { label: "Termini legali", href: "#" },
  { label: "Privacy policy", href: "#" },
  { label: "Cookie policy", href: "#" },
] as const;

/** Recensioni per carosello / marquee — testo fornito */
export const REVIEW_QUOTES = [
  {
    text: '"Lavoravo in un settore che non mi rappresentava più. Grazie a Zero To One Academy ho cambiato completamente carriera e oggi lavoro nel digital marketing per un\'azienda che amo." – Marco Rinaldi',
  },
  {
    text: "Avevo già un'attività ma non sapevo come portarla online. Grazie al loro affiancamento personalizzato ho costruito una strategia digitale che ha raddoppiato i miei clienti.",
  },
] as const;

export const COURSES: Array<{
  id: CourseId;
  order: number;
  title: string;
  description: string;
  /** URL (es. Unsplash) o path in `/public` */
  image: string;
}> = [
  {
    id: "venditore",
    order: 1,
    title: "Venditore",
    description:
      "Contatti i clienti, presenti offerte, rispondi ai dubbi. Usi tatto e chiarezza per trasformare interesse in fiducia, trattative in vendite, contatti in relazioni.",
    image: U("photo-1556761175-5973dc0f32e7", 960),
  },
  {
    id: "project-manager",
    order: 2,
    title: "Project Manager",
    description:
      "Organizzi il lavoro degli altri. Ti occupi delle scadenze, dei compiti, dei clienti. Fai in modo che tutto fili liscio, anche se ci sono più persone coinvolte in un progetto.",
    image: U("photo-1454165804606-c3d57bc86b40", 960),
  },
  {
    id: "social-media-manager",
    order: 3,
    title: "Social Media Manager",
    description:
      "Gestisci i profili Instagram, TikTok o Facebook di attività locali o brand. Pubblichi contenuti, rispondi ai commenti, studi cosa funziona per far crescere la pagina e portare clienti.",
    image: U("photo-1611162616475-46b635cb6868", 960),
  },
  {
    id: "videomaker",
    order: 4,
    title: "Videomaker",
    description:
      "Giri video per aziende, influencer, locali. Li monti, aggiungi musica, scritte, tagli e aggiusti. Crei contenuti che si fanno guardare fino alla fine e che aiutano a vendere.",
    image: U("photo-1492691527719-9d1e07e534b4", 960),
  },
  {
    id: "web-designer",
    order: 5,
    title: "Web Designer",
    description:
      "Costruisci siti web per aziende, negozi, professionisti. Usi piattaforme come WordPress o Wix. Il tuo lavoro è fare in modo che il sito sia bello, chiaro e funzioni bene.",
    image: U("photo-1498050108023-c5249f4df085", 960),
  },
  {
    id: "advertiser",
    order: 6,
    title: "Advertiser",
    description:
      "Imposti campagne, scegli immagini e testi, analizzi i dati. Usi Meta Ads o Google Ads per trasformare budget in clic, clic in vendite, vendite in risultati.",
    image: U("photo-1551288049-bebda4e38f71", 960),
  },
  {
    id: "personal-trainer",
    order: 7,
    title: "Personal Trainer",
    description:
      "Crei programmi di allenamento personalizzati, anche online. Segui le persone a distanza, con videochiamate o messaggi. Ti pagano per aiutarle a stare meglio e ottenere risultati veri.",
    image: U("photo-1571019613454-1cb2f99b2d8b", 960),
  },
  {
    id: "graphic-designer",
    order: 8,
    title: "Graphic Designer",
    description:
      "Crei loghi, post per Instagram, copertine, volantini. Usi programmi come Canva o Photoshop per trasformare idee in immagini chiare, professionali, pronte all’uso.",
    image: U("photo-1561070791-2526d30994b5", 960),
  },
  {
    id: "fotografo",
    order: 9,
    title: "Fotografo",
    description:
      "Scatti foto per matrimoni, ristoranti, prodotti, eventi. Impari a usare bene la luce, a fare editing, a creare immagini che le persone vogliono comprare o usare per promuoversi.",
    image: U("photo-1516035069371-29a1b244cc32", 960),
  },
  {
    id: "copywriter",
    order: 10,
    title: "Copywriter",
    description:
      "Scrivi testi per siti, email, pubblicità o post. Il tuo obiettivo è far capire, convincere, far agire. Serve chiarezza, ordine, e saper scrivere come si parla davvero.",
    image: U("photo-1434030216411-0b793f4b4173", 960),
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Candidatura",
    body: "Inviaci la tua richiesta compilando il form. È il primo passo per metterti in contatto con il nostro team di advisor.",
  },
  {
    step: "02",
    title: "Colloquio conoscitivo",
    body: "Un nostro advisor ti dedica una call individuale per conoscerti, comprendere le tue ambizioni e capire se il nostro percorso è davvero quello giusto per te.",
  },
  {
    step: "03",
    title: "Valutazione",
    body: "Analizziamo il tuo profilo e ti facciamo sapere se c'è il match. Selezioniamo solo candidati realmente motivati a investire su sé stessi.",
  },
  {
    step: "04",
    title: "Iscrizione",
    body: "Conferma il tuo posto e accedi al percorso. Il tuo tutor personale, la community e tutti gli strumenti per iniziare ti aspettano.",
  },
] as const;

export const FAQS = [
  {
    q: "È un corso?",
    a: "È un percorso di affiancamento personalizzato, costruito sulle tue esigenze e sui tuoi obiettivi, che unisce formazione, consulenza individuale e tutoring dedicato. Ad accompagnarti non trovi semplici insegnanti, ma manager e dirigenti d'azienda che applicano quelle competenze ogni giorno sul mercato. In più hai consulenze 1-to-1, eventi dal vivo, live private di formazione e un tutor personale che ti segue passo dopo passo. Tutto questo è incluso nella nostra offerta.",
  },
  {
    q: "Non ho alcuna esperienza nel digitale. Posso comunque iscrivermi?",
    a: "Assolutamente sì. Il nostro percorso è progettato per accompagnarti da zero fino al livello professionale, indipendentemente dal tuo background di partenza. Anzi, la maggior parte dei nostri studenti inizia senza alcuna competenza tecnica pregressa. Sarà nostro compito guidarti passo dopo passo, partendo dalle basi e costruendo insieme a te le competenze richieste dal mercato.",
  },
  {
    q: "Quanto tempo devo dedicare al percorso ogni settimana?",
    a: "Il percorso è pensato per essere compatibile anche con chi lavora o studia. Ti consigliamo di dedicare almeno 5-10 ore a settimana per ottenere risultati concreti, ma la flessibilità del nostro modello ti permette di organizzare le sessioni di studio e le consulenze in base ai tuoi impegni.",
  },
  {
    q: "È prevista la possibilità di pagare a rate?",
    a: "Sì, offriamo diverse formule di pagamento dilazionato per rendere il percorso accessibile a chiunque voglia investire seriamente sulla propria crescita professionale. I dettagli vengono illustrati durante la sessione di orientamento.",
  },
] as const;
