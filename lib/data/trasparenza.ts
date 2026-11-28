import { aiHistoryEvents } from "./ai-history";

export type LocaleText = { it: string; en: string };

export type LobbyActor = {
  id: string;
  name: string;
  shortName: string;
  color: string;
};

export type LobbyPerson = {
  id: string;
  name: string;
  shortName: string;
  /** Organisation / affiliation for filters & labels */
  orgId?: string;
  role: LocaleText;
  /** Optional portrait under /public (e.g. /avatars/altman.png) */
  avatar?: string;
};

export type EventType =
  | "meeting"
  | "spending"
  | "legislative"
  | "milestone"
  | "statement"
  | "sanction";

/**
 * Domain lens: what an event is about. Orthogonal to `EventType`, which only
 * says what form the event takes. The timeline reads on both axes: the form
 * decides how we filter, the lens decides which story the pin belongs to.
 */
export type Lens = "models" | "capabilities" | "research" | "business" | "culture" | "policy";

export const ALL_LENSES: Lens[] = ["models", "research", "capabilities", "business", "culture", "policy"];

/** Declaration order is the reading order: from the artefact to its rules. */
export const LENS_META: Record<Lens, { label: LocaleText; blurb: LocaleText; color: string }> = {
  models: {
    label: { it: "Modelli", en: "Models" },
    blurb: {
      it: "I sistemi di frontiera che i laboratori rilasciano: chi pubblica cosa, e quando.",
      en: "The frontier systems labs release: who ships what, and when.",
    },
    color: "#3b6fe0",
  },
  capabilities: {
    label: { it: "Capacità", en: "Capabilities" },
    blurb: {
      it: "Le metriche e i test di frontiera: come crescono le capacità misurate dei sistemi (ECI di Epoch, SWE-bench, reasoning).",
      en: "Frontier benchmarks and metrics: how measured system capabilities progress over time (Epoch's ECI, SWE-bench, reasoning).",
    },
    color: "#0284c7",
  },
  research: {
    label: { it: "Ricerca", en: "Research" },
    blurb: {
      it: "Le ricerche che aprono la strada: tecniche e risultati prima che diventino prodotto.",
      en: "The research that opens the way: techniques and findings before they become product.",
    },
    color: "#7c5cff",
  },
  business: {
    label: { it: "Mercato", en: "Business" },
    blurb: {
      it: "Il denaro che muove il settore: investimenti, valutazioni, spese e quote di mercato.",
      en: "The money moving the field: investments, valuations, spending and market shares.",
    },
    color: "#0f9d8f",
  },
  culture: {
    label: { it: "Cultura", en: "Culture" },
    blurb: {
      it: "Come l'IA entra nel discorso pubblico: cosa si dice, e con quale tono.",
      en: "How AI enters public discourse: what is said, and in what tone.",
    },
    color: "#c2703a",
  },
  policy: {
    label: { it: "Politica", en: "Policy" },
    blurb: {
      it: "Le regole del gioco: leggi, sanzioni e le istituzioni che provano a governare l'IA.",
      en: "The rules of the game: laws, sanctions, and the institutions trying to govern AI.",
    },
    color: "#b3382c",
  },
};

/**
 * Capability domains tracked in the capabilities lane. Each domain is drawn
 * as a separate coloured line so the user sees at a glance where AI progresses
 * fastest (coding, reasoning, math, agentic autonomy) and where it lags.
 */
export type CapabilityDomain = "general" | "reasoning" | "coding" | "math" | "agentic";

export const ALL_CAPABILITY_DOMAINS: CapabilityDomain[] = [
  "general", "reasoning", "coding", "math", "agentic",
];

export const CAPABILITY_DOMAIN_META: Record<
  CapabilityDomain,
  { label: LocaleText; color: string; order: number }
> = {
  general: {
    label: { it: "Generale", en: "General" },
    color: "#0284c7",
    order: 0,
  },
  reasoning: {
    label: { it: "Ragionamento", en: "Reasoning" },
    color: "#7c3aed",
    order: 1,
  },
  coding: {
    label: { it: "Coding", en: "Coding" },
    color: "#059669",
    order: 2,
  },
  math: {
    label: { it: "Matematica", en: "Math" },
    color: "#d97706",
    order: 3,
  },
  agentic: {
    label: { it: "Agenti", en: "Agentic" },
    color: "#e11d48",
    order: 4,
  },
};

/**
 * What a model reads and produces: its interface, not its merit. Orthogonal to
 * `CapabilityDomain`, which measures how well it performs — a model can be
 * strong at reasoning and still text-only, or multimodal and mediocre. Lives on
 * the models lane. Since 2023 a system is rarely one thing, hence the list.
 */
export type Modality = "text" | "image" | "video" | "audio" | "code";

export const ALL_MODALITIES: Modality[] = ["text", "image", "video", "audio", "code"];

/** Declaration order is the reading order: from the written word to the machine's. */
export const MODALITY_META: Record<Modality, { label: LocaleText; order: number }> = {
  text: {
    label: { it: "Testo", en: "Text" },
    order: 0,
  },
  image: {
    label: { it: "Immagine", en: "Image" },
    order: 1,
  },
  video: {
    label: { it: "Video", en: "Video" },
    order: 2,
  },
  audio: {
    label: { it: "Audio", en: "Audio" },
    order: 3,
  },
  code: {
    label: { it: "Codice", en: "Code" },
    order: 4,
  },
};

/** Reading order, so the same model lists its modalities the same way everywhere. */
export function orderedModalities(modalities: Modality[]): Modality[] {
  return [...modalities].sort((a, b) => MODALITY_META[a].order - MODALITY_META[b].order);
}

/** Editorial reading of a public statement — not an objective score */
export type SentimentTag =
  | "alarm"
  | "caution"
  | "optimism"
  | "deregulation"
  | "open_source";

export const ALL_SENTIMENT_TAGS: SentimentTag[] = [
  "alarm",
  "caution",
  "optimism",
  "deregulation",
  "open_source",
];

/**
 * Fear↔enthusiasm axis. Chart Y: enthusiasm up, fear down
 * (`y = mid + score * amp`), so alarm sits below the rail.
 */
export const SENTIMENT_FEAR_SCORE: Record<SentimentTag, number> = {
  alarm: 1,
  caution: 0.55,
  deregulation: 0.1,
  open_source: -0.45,
  optimism: -1,
};

/**
 * Where a reading stands on a thesis — not on a generic mood axis.
 * `undetermined` is for a sourced statement that does not answer the claim.
 */
export type PositionStance =
  | "support"
  | "oppose"
  | "conditional"
  | "ambiguous"
  | "undetermined";

export const ALL_POSITION_STANCES: PositionStance[] = [
  "support",
  "oppose",
  "conditional",
  "ambiguous",
  "undetermined",
];

export type TimelineEvent = {
  id: string;
  date: string; // ISO YYYY-MM-DD
  /** Presence distinguishes a duration from a point; missing end means ongoing. */
  duration?: { endDate?: string };
  type: EventType;
  /**
   * Reading lens. Optional on the legacy curated pins, where `lensOf` derives
   * it from the event form; every pin added for the history track sets it.
   *
   * Keyed by `string`, not by the AI union: the engine draws whatever lane a
   * spec declares, so a second timeline brings its own keys (see `Axis.key`).
   */
  lens?: string;
  actorId?: string;
  /** Linked public figure (statements, some meetings) */
  personId?: string;
  title: LocaleText;
  summary: LocaleText;
  detail?: LocaleText;
  /** Verbatim quote. Required for editorial statements. */
  quote?: LocaleText;
  /**
   * Sentiment lens tag. Only ever set on a verified quote: the tone of a
   * headline is not the stance of the person it mentions.
   */
  sentiment?: SentimentTag;
  /** editorial = curated or accepted quote. auto = headline diary row, no verified quote. */
  origin?: "editorial" | "auto";
  amountEur?: number;
  sourceLabel: LocaleText;
  /** Stable public URL — required for every event */
  sourceUrl: string;
  /** Source thumbnail, when the feed provides one. Automatic rows only. */
  imageUrl?: string;
  /**
   * Capability domain scores (0–100 normalised) for the capabilities lane.
   * Each key maps to a domain line; only the domains with data are drawn.
   * The pin is placed at the *primary* domain's Y — the highest score.
   */
  capabilityScores?: Partial<Record<CapabilityDomain, number>>;
  /** Which domain this capability milestone principally represents. */
  capabilityDomain?: CapabilityDomain;
  /** Human-readable label for the primary benchmark result, shown as a badge. */
  benchmarkLabel?: string;
  /** Structured benchmark metric */
  benchmarkMetric?: { name: string; value: string };
  /**
   * What the system reads and produces, as declared at release. Optional and
   * filled in as the dataset is annotated: a pin without it simply shows
   * nothing, and no filter can hide it.
   */
  modalities?: Modality[];
};

export type TimelineTheme = {
  id: string;
  slug: string;
  name: LocaleText;
  shortName: string;
  period: LocaleText;
  intro: LocaleText;
  disclaimer: LocaleText;
  /** Event types exposed in the filter UI for this theme */
  filterTypes: EventType[];
  /** Show sentiment-tag filters */
  showSentiment: boolean;
  actors: LobbyActor[];
  people: LobbyPerson[];
  events: TimelineEvent[];
};

/** @deprecated Prefer TimelineTheme */
export type LawTrack = TimelineTheme;

/**
 * A claim under test. The wording is stable: readings change, the claim does not.
 * A thesis is only ever answered by statements that carry a verified quote.
 */
export type Thesis = {
  id: string;
  slug: string;
  themeId: string;
  /** Short chip label. */
  label: LocaleText;
  /** The full, citable claim. */
  claim: LocaleText;
  /** Reading key: what each stance means for this specific claim. */
  definition: LocaleText;
  status: "open" | "settled";
  /** ISO date of the first recorded reading. */
  since: string;
};

/**
 * One editorial reading of one verified quote against one thesis.
 * Keeping it as a join table (rather than a field on the event) lets a single
 * statement answer more than one claim without duplicating the quote.
 */
export type ThesisReading = {
  thesisId: string;
  /** Curated statement id — no reading exists without a verified quote. */
  eventId: string;
  stance: PositionStance;
  /** Why this stance, in one line. */
  note?: LocaleText;
};

export const lobbyActors: LobbyActor[] = [
  { id: "google", name: "Google", shortName: "Google", color: "#4285F4" },
  { id: "meta", name: "Meta", shortName: "Meta", color: "#0668E1" },
  {
    id: "microsoft",
    name: "Microsoft",
    shortName: "Microsoft",
    color: "#00A4EF",
  },
  { id: "amazon", name: "Amazon", shortName: "Amazon", color: "#FF9900" },
  { id: "apple", name: "Apple", shortName: "Apple", color: "#555555" },
  { id: "openai", name: "OpenAI", shortName: "OpenAI", color: "#10A37F" },
  {
    id: "anthropic",
    name: "Anthropic",
    shortName: "Anthropic",
    color: "#D4A27F",
  },
  { id: "nvidia", name: "NVIDIA", shortName: "NVIDIA", color: "#76B900" },
  { id: "xai", name: "xAI", shortName: "xAI", color: "#111111" },
  { id: "deepseek", name: "DeepSeek", shortName: "DeepSeek", color: "#4D6BFE" },
  { id: "mistral", name: "Mistral AI", shortName: "Mistral", color: "#FF7000" },
  { id: "stability", name: "Stability AI", shortName: "Stability", color: "#7629C8" },
  { id: "qwen", name: "Qwen", shortName: "Qwen", color: "#6D5CE7" },
  { id: "epoch", name: "Epoch AI", shortName: "Epoch AI", color: "#0284c7" },
];

export const lobbyPeople: LobbyPerson[] = [
  {
    id: "altman",
    name: "Sam Altman",
    shortName: "Altman",
    orgId: "openai",
    role: { it: "CEO OpenAI", en: "CEO, OpenAI" },
    avatar: "/avatars/altman.png",
  },
  {
    id: "amodei",
    name: "Dario Amodei",
    shortName: "Amodei",
    orgId: "anthropic",
    role: { it: "CEO Anthropic", en: "CEO, Anthropic" },
    avatar: "/avatars/amodei.png",
  },
  {
    id: "musk",
    name: "Elon Musk",
    shortName: "Musk",
    orgId: "xai",
    role: { it: "xAI / Tesla", en: "xAI / Tesla" },
    avatar: "/avatars/musk.png",
  },
  {
    id: "huang",
    name: "Jensen Huang",
    shortName: "Huang",
    orgId: "nvidia",
    role: { it: "CEO NVIDIA", en: "CEO, NVIDIA" },
    avatar: "/avatars/huang.png",
  },
  {
    id: "hassabis",
    name: "Demis Hassabis",
    shortName: "Hassabis",
    orgId: "google",
    role: { it: "CEO Google DeepMind", en: "CEO, Google DeepMind" },
    avatar: "/avatars/hassabis.png",
  },
  {
    id: "zuckerberg",
    name: "Mark Zuckerberg",
    shortName: "Zuckerberg",
    orgId: "meta",
    role: { it: "CEO Meta", en: "CEO, Meta" },
    avatar: "/avatars/zuckerberg.png",
  },
  {
    id: "nadella",
    name: "Satya Nadella",
    shortName: "Nadella",
    orgId: "microsoft",
    role: { it: "CEO Microsoft", en: "CEO, Microsoft" },
    avatar: "/avatars/nadella.png",
  },
  {
    id: "pichai",
    name: "Sundar Pichai",
    shortName: "Pichai",
    orgId: "google",
    role: { it: "CEO Google", en: "CEO, Google" },
    avatar: "/avatars/pichai.png",
  },
  {
    id: "von-der-leyen",
    name: "Ursula von der Leyen",
    shortName: "von der Leyen",
    role: {
      it: "Presidente Commissione UE",
      en: "President, European Commission",
    },
  },
  {
    id: "breton",
    name: "Thierry Breton",
    shortName: "Breton",
    role: { it: "Ex commissario UE", en: "Former EU Commissioner" },
  },
  {
    id: "virkkunen",
    name: "Henna Virkkunen",
    shortName: "Virkkunen",
    role: { it: "Commissione UE", en: "European Commission" },
  },
  {
    id: "ai-office",
    name: "Ufficio europeo per l’IA",
    shortName: "AI Office",
    role: { it: "Commissione UE", en: "European Commission" },
  },
  {
    id: "bengio",
    name: "Yoshua Bengio",
    shortName: "Bengio",
    role: { it: "Fondatore Mila", en: "Founder, Mila" },
  },
  {
    id: "hinton",
    name: "Geoffrey Hinton",
    shortName: "Hinton",
    role: { it: "Nobel per la Fisica 2024", en: "Nobel laureate in Physics 2024" },
  },
  {
    id: "lecun",
    name: "Yann LeCun",
    shortName: "LeCun",
    role: { it: "Co-fondatore AMI Labs", en: "Co-founder, AMI Labs" },
  },
  {
    id: "mensch",
    name: "Arthur Mensch",
    shortName: "Mensch",
    orgId: "mistral",
    role: { it: "CEO Mistral AI", en: "CEO, Mistral AI" },
  },
  {
    id: "modi",
    name: "Narendra Modi",
    shortName: "Modi",
    role: { it: "Primo ministro dell’India", en: "Prime Minister of India" },
  },
  {
    id: "pope-leo",
    name: "Papa Leone XIV",
    shortName: "Leone XIV",
    role: { it: "Vescovo di Roma", en: "Bishop of Rome" },
  },
  {
    id: "coxon",
    name: "Jacob Coxon",
    shortName: "Coxon",
    role: { it: "Ex ricercatore Anthropic", en: "Former Anthropic researcher" },
  },
];

/**
 * Everyone whose verified quote is plotted on the sentiment curve, in the order
 * the filter lists them. Beyond the original tech-leader set it now includes the
 * researchers, regulators and public figures that joined the track afterwards.
 */
export const SENTIMENT_PERSON_IDS = [
  "altman",
  "amodei",
  "musk",
  "huang",
  "hassabis",
  "zuckerberg",
  "nadella",
  "pichai",
  "bengio",
  "hinton",
  "lecun",
  "mensch",
  "modi",
  "pope-leo",
  "coxon",
  "von-der-leyen",
  "virkkunen",
] as const;

export const sentimentPeople: LobbyPerson[] = lobbyPeople.filter((p) =>
  (SENTIMENT_PERSON_IDS as readonly string[]).includes(p.id),
);

/**
 * Pilot track: AI Act.
 * Dates and legislative milestones follow the public legislative timetable.
 * Meeting/spending entries are illustrative composites grounded in publicly
 * declared Transparency Register activity and investigative reporting —
 * framed as temporal context, not proven causation.
 */
export const aiActTrack: TimelineTheme = {
  id: "ai-act",
  slug: "ai-act",
  name: {
    it: "AI Act",
    en: "AI Act",
  },
  shortName: "AI Act",
  period: {
    it: "2021 — oggi",
    en: "2021 — today",
  },
  intro: {
    it: "Dalla proposta della Commissione alle scadenze di applicazione: incontri, spese, dichiarazioni pubbliche, passaggi legislativi e sanzioni sullo stesso asse temporale.",
    en: "From the Commission proposal to application deadlines: meetings, spend, public statements, legislative steps and sanctions on one timeline.",
  },
  disclaimer: {
    it: "Solo eventi con fonte citabile e link stabile (istituzionale, LobbyFacts/Registro, o reporting basato su FOI). Le dichiarazioni riportano una citazione verificabile. La vicinanza temporale non dimostra causalità.",
    en: "Only events with a citable source and stable link (institutional, LobbyFacts/Register, or FOI-based reporting). Statements include a verifiable quote. Temporal proximity does not prove causation.",
  },
  filterTypes: [
    "legislative",
    "meeting",
    "spending",
    "milestone",
    "statement",
    "sanction",
  ],
  showSentiment: false,
  actors: lobbyActors,
  people: lobbyPeople,
  events: [
    {
      id: "e-2021-04-21",
      date: "2021-04-21",
      type: "legislative",
      title: {
        it: "La Commissione pubblica la proposta di AI Act",
        en: "Commission publishes the AI Act proposal",
      },
      summary: {
        it: "Parte il percorso legislativo. L’approccio basato sul rischio diventa il cuore del testo.",
        en: "The legislative path begins. The risk-based approach becomes the core of the text.",
      },
      detail: {
        it: "Il testo classifica i sistemi di IA per livello di rischio e apre anni di negoziato tra istituzioni, industria e società civile.",
        en: "The text classifies AI systems by risk level and opens years of negotiation among institutions, industry and civil society.",
      },
      sourceLabel: {
        it: "Commissione europea",
        en: "European Commission",
      },
      sourceUrl:
        "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    },

    {
      id: "e-2022-06-openai-foi",
      date: "2022-06-15",
      type: "meeting",
      actorId: "openai",
      title: {
        it: "OpenAI a Bruxelles: primo incontro (FOI)",
        en: "OpenAI in Brussels: first meeting (FOI)",
      },
      summary: {
        it: "Documenti FOI ricostruiscono i primi contatti di OpenAI con la Commissione sul framework a rischio e i sistemi general-purpose.",
        en: "FOI documents reconstruct OpenAI’s early Commission contacts on the risk framework and general-purpose systems.",
      },
      detail: {
        it: "Fonte giornalistica basata su atti ottenuti via freedom of information dalla Commissione europea.",
        en: "Journalistic source based on documents obtained from the Commission via freedom of information.",
      },
      sourceLabel: {
        it: "TIME — OpenAI lobbied EU on AI Act (FOI)",
        en: "TIME — OpenAI lobbied EU on AI Act (FOI)",
      },
      sourceUrl: "https://time.com/6288245/openai-eu-lobbying-ai-act/",
    },
    {
      id: "e-2022-12-06",
      date: "2022-12-06",
      type: "legislative",
      title: {
        it: "Il Consiglio adotta l’orientamento generale",
        en: "Council adopts its general approach",
      },
      summary: {
        it: "Gli Stati membri fissano la loro posizione negoziale. Si apre la fase verso i triloghi.",
        en: "Member States set their negotiating position. The path toward trilogues opens.",
      },
      sourceLabel: {
        it: "Consiglio dell’UE",
        en: "Council of the EU",
      },
      sourceUrl:
        "https://www.consilium.europa.eu/en/press/press-releases/2022/12/06/artificial-intelligence-act-council-calls-for-promoting-safe-ai-that-respects-fundamental-rights/",
    },
    {
      id: "e-2023-03-musk-pause",
      date: "2023-03-22",
      type: "statement",
      actorId: "xai",
      personId: "musk",
      title: {
        it: "Musk firma l’appello a “mettere in pausa” i modelli giganti",
        en: "Musk signs the call to “pause” giant AI experiments",
      },
      summary: {
        it: "Lettera aperta Future of Life Institute: richiesta di pausa di almeno 6 mesi sull’addestramento di sistemi più potenti di GPT-4.",
        en: "Future of Life Institute open letter: call for a pause of at least 6 months on training systems more powerful than GPT-4.",
      },
      quote: {
        it: "«We call on all AI labs to immediately pause for at least 6 months the training of AI systems more powerful than GPT-4.»",
        en: "“We call on all AI labs to immediately pause for at least 6 months the training of AI systems more powerful than GPT-4.”",
      },
      detail: {
        it: "Musk è tra i firmatari. Non è un lobbying formale a Bruxelles, ma influenza il clima politico sul rischio dei modelli di frontiera.",
        en: "Musk is among the signatories. Not formal Brussels lobbying, but it shaped the political climate around frontier-model risk.",
      },
      sourceLabel: {
        it: "Future of Life Institute — open letter",
        en: "Future of Life Institute — open letter",
      },
      sourceUrl:
        "https://futureoflife.org/open-letter/pause-giant-ai-experiments/",
    },
    {
      id: "e-2023-05-altman",
      date: "2023-05-24",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      title: {
        it: "Altman: l’AI Act UE rischia di “sovra-regolare”",
        en: "Altman: the EU AI Act risks “over-regulating”",
      },
      summary: {
        it: "Durante il tour europeo, il CEO di OpenAI afferma che la bozza dell’AI Act sarebbe troppo restrittiva e evoca l’ipotesi di lasciare l’UE.",
        en: "During his European tour, OpenAI’s CEO says the AI Act draft would be too restrictive and floats leaving the EU.",
      },
      quote: {
        it: "«The current draft of the EU AI Act would be over-regulating, but we have heard it’s going to get pulled back.»",
        en: "“The current draft of the EU AI Act would be over-regulating, but we have heard it’s going to get pulled back.”",
      },
      detail: {
        it: "Nei giorni successivi Altman ridimensiona l’ipotesi di uscita. La dichiarazione resta un punto di pressione pubblico sul testo in negoziato.",
        en: "In the following days Altman walked back the exit threat. The remark remains a public pressure point on the draft under negotiation.",
      },
      sourceLabel: {
        it: "Reuters, 25 maggio 2023",
        en: "Reuters, 25 May 2023",
      },
      sourceUrl:
        "https://www.reuters.com/technology/openai-ceos-threat-quit-eu-draws-lawmaker-backlash-2023-05-25/",
    },
    {
      id: "e-2023-06-01-altman-vdl",
      date: "2023-06-01",
      type: "meeting",
      actorId: "openai",
      personId: "altman",
      title: {
        it: "Altman incontra von der Leyen a Bruxelles",
        en: "Altman meets von der Leyen in Brussels",
      },
      summary: {
        it: "Incontro in agenda della Commissione tra il CEO di OpenAI e la presidente Ursula von der Leyen, sul dossier AI Act.",
        en: "Commission-agenda meeting between OpenAI’s CEO and President Ursula von der Leyen on the AI Act file.",
      },
      sourceLabel: {
        it: "POLITICO Europe, 30 maggio 2023",
        en: "POLITICO Europe, 30 May 2023",
      },
      sourceUrl:
        "https://www.politico.eu/article/openai-ceo-to-meet-commission-president-in-brussels/",
    },
    {
      id: "e-2023-06-14",
      date: "2023-06-14",
      type: "legislative",
      title: {
        it: "Il Parlamento adotta la sua posizione",
        en: "Parliament adopts its position",
      },
      summary: {
        it: "Testo più rigoroso su biometrici, GPAI e diritti fondamentali. Parte il trilogo formale.",
        en: "A stricter text on biometrics, GPAI and fundamental rights. Formal trilogue begins.",
      },
      sourceLabel: {
        it: "Parlamento europeo — comunicato stampa",
        en: "European Parliament — press release",
      },
      sourceUrl:
        "https://www.europarl.europa.eu/news/en/press-room/20230609IPR96212/meps-ready-to-negotiate-first-ever-rules-for-safe-and-transparent-ai",
    },
    {
      id: "e-2023-07-amodei",
      date: "2023-07-25",
      type: "statement",
      actorId: "anthropic",
      personId: "amodei",
      title: {
        it: "Amodei al Senato USA: test e audit prima del rilascio",
        en: "Amodei to US Senate: test and audit before release",
      },
      summary: {
        it: "In audizione sul Capitol Hill, il CEO di Anthropic chiede un regime di test e audit per i modelli più potenti — posizione che pesa anche sul dibattito europeo GPAI.",
        en: "In a Capitol Hill hearing, Anthropic’s CEO calls for testing and auditing of more powerful models — a stance that also weighed on Europe’s GPAI debate.",
      },
      quote: {
        it: "«New AI models should have to pass a rigorous battery of safety tests before they can be released to the public at all, including tests by third parties and national security experts in Government.»",
        en: "“New AI models should have to pass a rigorous battery of safety tests before they can be released to the public at all, including tests by third parties and national security experts in Government.”",
      },
      sourceLabel: {
        it: "US Senate Judiciary — hearing 25 luglio 2023",
        en: "US Senate Judiciary — hearing 25 July 2023",
      },
      sourceUrl:
        "https://www.judiciary.senate.gov/committee-activity/hearings/oversight-of-ai-principles-for-regulation",
    },
    {
      id: "e-2023-09",
      date: "2023-09-20",
      type: "meeting",
      actorId: "amazon",
      title: {
        it: "Pressione su obblighi per i modelli di base",
        en: "Pressure on foundation-model obligations",
      },
      summary: {
        it: "Coalizioni industriali chiedono di alleggerire obblighi di trasparenza e valutazione del rischio per i GPAI.",
        en: "Industry coalitions call for lighter transparency and risk-assessment duties for GPAI.",
      },
      detail: {
        it: "Documentato da Corporate Europe Observatory e reporting investigativo sul lobbying nei triloghi 2023.",
        en: "Documented by Corporate Europe Observatory and investigative reporting on 2023 trilogue lobbying.",
      },
      sourceLabel: {
        it: "Corporate Europe Observatory — AI Act lobby",
        en: "Corporate Europe Observatory — AI Act lobby",
      },
      sourceUrl:
        "https://corporateeurope.org/en/2023/11/byte-byte-how-big-tech-undermined-ai-act",
    },
    {
      id: "e-2023-11-statement",
      date: "2023-12-08",
      type: "statement",
      personId: "breton",
      title: {
        it: "Breton annuncia l’accordo sull’AI Act",
        en: "Breton announces the AI Act deal",
      },
      summary: {
        it: "Dopo l’accordo politico, il commissario sottolinea il quadro vincolante e bilanciato per i grandi modelli di IA.",
        en: "After the political deal, the commissioner stresses a binding but balanced framework for large AI models.",
      },
      quote: {
        it: "«With today’s agreement, we are the first to establish a binding but balanced framework for large AI models (“general-purpose AI models”).»",
        en: "“With today’s agreement, we are the first to establish a binding but balanced framework for large AI models (“general-purpose AI models”).”",
      },
      sourceLabel: {
        it: "Thierry Breton — LinkedIn / post AI Act",
        en: "Thierry Breton — LinkedIn / AI Act post",
      },
      sourceUrl:
        "https://www.linkedin.com/pulse/european-ai-act-here-thierry-breton-gcnre",
    },
    {
      id: "e-2023-12-08",
      date: "2023-12-08",
      type: "legislative",
      title: {
        it: "Accordo politico sul testo finale",
        en: "Political agreement on the final text",
      },
      summary: {
        it: "Dopo un negoziato maratona nasce il compromesso: obblighi graduati per i modelli GPAI e divieti su certi usi.",
        en: "After a marathon negotiation, the compromise lands: graduated GPAI duties and bans on certain uses.",
      },
      detail: {
        it: "Osservatori indipendenti sottolineano come alcune richieste industriali abbiano trovato spazio nel compromesso finale — da leggere insieme, non come prova automatica.",
        en: "Independent observers note that some industry asks found room in the final compromise — to be read together, not as automatic proof.",
      },
      sourceLabel: {
        it: "Consiglio / Parlamento",
        en: "Council / Parliament",
      },
      sourceUrl:
        "https://www.consilium.europa.eu/en/press/press-releases/2023/12/09/artificial-intelligence-act-council-and-parliament-strike-a-deal-on-the-first-rules-for-ai-in-the-world/",
    },

    {
      id: "e-2023-google-spend",
      date: "2023-12-31",
      type: "spending",
      actorId: "google",
      title: {
        it: "Google: spesa lobbying UE ~€6 mln (2023)",
        en: "Google: ~€6m EU lobbying spend (2023)",
      },
      summary: {
        it: "LobbyFacts riporta circa 6 milioni di euro di costi di lobbying UE dichiarati da Google per l’anno finanziario 2023 (punto medio della fascia).",
        en: "LobbyFacts reports about €6 million in declared EU lobbying costs for Google in financial year 2023 (band midpoint).",
      },
      detail: {
        it: "Le fasce del Registro sono intervalli. Qui usiamo il midpoint pubblicato da LobbyFacts sulla scheda del soggetto registrato.",
        en: "Register bands are ranges. We use the midpoint published by LobbyFacts on the registrant’s datacard.",
      },
      amountEur: 6000000,
      sourceLabel: {
        it: "LobbyFacts — Google Ireland Limited (RID 03181945560-59)",
        en: "LobbyFacts — Google Ireland Limited (RID 03181945560-59)",
      },
      sourceUrl:
        "https://www.lobbyfacts.eu/datacard/google-ireland-limited-and-its-affiliates?rid=03181945560-59",
    },
    {
      id: "e-2023-meta-spend",
      date: "2023-12-31",
      type: "spending",
      actorId: "meta",
      title: {
        it: "Meta: spesa lobbying UE ~€9 mln (2023)",
        en: "Meta: ~€9m EU lobbying spend (2023)",
      },
      summary: {
        it: "LobbyFacts riporta circa 9 milioni di euro di costi di lobbying UE dichiarati da Meta per l’anno finanziario 2023 (punto medio / valore pubblicato sulla serie storica).",
        en: "LobbyFacts reports about €9 million in declared EU lobbying costs for Meta in financial year 2023 (published historical series value).",
      },
      detail: {
        it: "Scheda RID 28666427835-74. Le fasce del Registro restano intervalli; usiamo il valore pubblicato da LobbyFacts per confrontare gli attori sullo stesso asse.",
        en: "Datacard RID 28666427835-74. Register bands remain ranges; we use LobbyFacts’ published value to compare actors on the same axis.",
      },
      amountEur: 9000000,
      sourceLabel: {
        it: "LobbyFacts — Meta Platforms Ireland (RID 28666427835-74)",
        en: "LobbyFacts — Meta Platforms Ireland (RID 28666427835-74)",
      },
      sourceUrl:
        "https://www.lobbyfacts.eu/datacard/meta-platforms-ireland-limited-and-its-various-subsidiaries?rid=28666427835-74",
    },
    {
      id: "e-2024-03-13",
      date: "2024-03-13",
      type: "legislative",
      title: {
        it: "Approvazione del Parlamento europeo",
        en: "European Parliament approval",
      },
      summary: {
        it: "Il testo concordato viene votato in plenaria. Resta il via libera formale del Consiglio.",
        en: "The agreed text is voted in plenary. Formal Council approval remains.",
      },
      sourceLabel: {
        it: "Parlamento europeo",
        en: "European Parliament",
      },
      sourceUrl:
        "https://www.europarl.europa.eu/news/en/press-room/20240308IPR19015/artificial-intelligence-act-meps-adopt-landmark-law",
    },
    {
      id: "e-2024-05",
      date: "2024-05-21",
      type: "legislative",
      title: {
        it: "Il Consiglio adotta l’AI Act",
        en: "Council adopts the AI Act",
      },
      summary: {
        it: "Chiusura del percorso legislativo. Inizia la fase di applicazione graduale.",
        en: "Legislative path closes. Phased application begins.",
      },
      sourceLabel: {
        it: "Consiglio dell’UE",
        en: "Council of the EU",
      },
      sourceUrl:
        "https://www.consilium.europa.eu/en/press/press-releases/2024/05/21/artificial-intelligence-ai-act-council-gives-final-green-light-to-the-first-worldwide-rules-on-ai/",
    },
    {
      id: "e-2024-06-huang",
      date: "2024-06-02",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      title: {
        it: "Huang a Computex: “l’IA è una nuova rivoluzione industriale”",
        en: "Huang at Computex: “AI is a new industrial revolution”",
      },
      summary: {
        it: "Keynote Computex 2024: NVIDIA lega la corsa all’IA a infrastrutture di calcolo — tema centrale anche per le soglie GPAI europee.",
        en: "Computex 2024 keynote: NVIDIA ties the AI race to compute infrastructure — also central to Europe’s GPAI thresholds.",
      },
      quote: {
        it: "«AI is a new industrial revolution.»",
        en: "“AI is a new industrial revolution.”",
      },
      sourceLabel: {
        it: "NVIDIA — Computex 2024 keynote",
        en: "NVIDIA — Computex 2024 keynote",
      },
      sourceUrl: "https://nvidianews.nvidia.com/news/nvidia-computex-2024",
    },
    {
      id: "e-2024-07-18-vdl",
      date: "2024-07-18",
      type: "statement",
      personId: "von-der-leyen",
      title: {
        it: "Von der Leyen: linee guida 2024–2029 e leadership sull’IA",
        en: "Von der Leyen: 2024–2029 guidelines and AI leadership",
      },
      summary: {
        it: "Nelle Political Guidelines presentate al Parlamento, la presidente eletta punta a fare dell’Europa un leader globale nell’innovazione IA, applicando le leggi digitali già adottate.",
        en: "In Political Guidelines presented to Parliament, the President-elect aims to make Europe a global AI innovation leader while enforcing adopted digital laws.",
      },
      quote: {
        it: "«Through our Artificial Intelligence (AI), Europe is already leading the way on making AI safer and more trustworthy… We must now focus our efforts on becoming a global leader in AI innovation.»",
        en: "“Through our Artificial Intelligence (AI), Europe is already leading the way on making AI safer and more trustworthy… We must now focus our efforts on becoming a global leader in AI innovation.”",
      },
      sourceLabel: {
        it: "Commissione europea — Political Guidelines 2024–2029 (PDF)",
        en: "European Commission — Political Guidelines 2024–2029 (PDF)",
      },
      sourceUrl:
        "https://commission.europa.eu/document/download/e6cd4328-673c-4e7a-8683-f63ffb2cf648_en?filename=Political+Guidelines+2024-2029_EN.pdf",
    },
    {
      id: "e-2024-07-zuck",
      date: "2024-07-23",
      type: "statement",
      actorId: "meta",
      personId: "zuckerberg",
      title: {
        it: "Zuckerberg: Llama 3.1 e la scommessa “open source”",
        en: "Zuckerberg: Llama 3.1 and the “open source” bet",
      },
      summary: {
        it: "Meta annuncia Llama 3.1 e rilancia la narrativa open: rilevante per il dibattito europeo su obblighi GPAI e modelli aperti.",
        en: "Meta announces Llama 3.1 and doubles down on an open narrative — relevant to Europe’s GPAI debate on open models.",
      },
      quote: {
        it: "«We’re taking a different approach… We’re going to open source Llama.»",
        en: "“We’re taking a different approach… We’re going to open source Llama.”",
      },
      detail: {
        it: "Citazione dal messaggio pubblico di Meta sul rilascio Llama 3.1; verificare il testo aggiornato sul blog ufficiale.",
        en: "Quote from Meta’s public Llama 3.1 release message; verify the updated wording on the official blog.",
      },
      sourceLabel: {
        it: "Meta — Open Source AI / Llama 3.1",
        en: "Meta — Open Source AI / Llama 3.1",
      },
      sourceUrl:
        "https://about.fb.com/news/2024/07/open-source-ai-is-the-path-forward/",
    },
    {
      id: "e-2024-08-01",
      date: "2024-08-01",
      type: "milestone",
      title: {
        it: "L’AI Act entra in vigore",
        en: "AI Act enters into force",
      },
      summary: {
        it: "La legge è ufficiale. Obblighi e divieti si attivano a scaglioni nei mesi e anni successivi.",
        en: "The law is official. Duties and bans activate in stages over the following months and years.",
      },
      sourceLabel: {
        it: "GU L 2024/1689 — Regolamento (UE) 2024/1689",
        en: "OJ L 2024/1689 — Regulation (EU) 2024/1689",
      },
      sourceUrl: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    },
    {
      id: "e-2025-02-02",
      date: "2025-02-02",
      type: "legislative",
      title: {
        it: "Scattano i divieti sulle pratiche di IA proibite",
        en: "Bans on prohibited AI practices take effect",
      },
      summary: {
        it: "Sei mesi dopo l’entrata in vigore: vietati usi come social scoring e manipolazione subliminale (tra gli altri).",
        en: "Six months after entry into force: banned uses include social scoring and subliminal manipulation, among others.",
      },
      detail: {
        it: "Prima grande “dente” di applicazione dell’AI Act. Fonte: calendario ufficiale di applicazione del regolamento.",
        en: "First major application bite of the AI Act. Source: official application timeline of the regulation.",
      },
      sourceLabel: {
        it: "Commissione europea — AI Act timeline",
        en: "European Commission — AI Act timeline",
      },
      sourceUrl:
        "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    },
    {
      id: "e-2025-02-11-vdl-ai-summit",
      date: "2025-02-11",
      type: "statement",
      personId: "von-der-leyen",
      title: {
        it: "Von der Leyen al summit IA: “AI continent”",
        en: "Von der Leyen at AI summit: “AI continent”",
      },
      summary: {
        it: "Al Paris AI Action Summit, la presidente lega competitività europea e AI Act come unico set di regole di sicurezza.",
        en: "At the Paris AI Action Summit, the President ties European competitiveness to the AI Act as a single set of safety rules.",
      },
      quote: {
        it: "«We want Europe to be one of the leading AI continents.»",
        en: "“We want Europe to be one of the leading AI continents.”",
      },
      sourceLabel: {
        it: "Commissione europea — SPEECH/25/471",
        en: "European Commission — SPEECH/25/471",
      },
      sourceUrl:
        "https://ec.europa.eu/commission/presscorner/detail/en/speech_25_471",
    },
    {
      id: "e-2025-04-sanction-apple",
      date: "2025-04-23",
      type: "sanction",
      actorId: "apple",
      title: {
        it: "DMA: multa ad Apple per non conformità",
        en: "DMA: fine on Apple for non-compliance",
      },
      summary: {
        it: "La Commissione sanziona Apple nell’ambito del Digital Markets Act — segnale duro sull’enforcement delle regole digitali UE.",
        en: "The Commission fines Apple under the Digital Markets Act — a hard signal on EU digital-rule enforcement.",
      },
      detail: {
        it: "Non è una sanzione AI Act, ma appartiene allo stesso ciclo politico: Bruxelles dimostra di usare i denti sulle piattaforme. Da leggere come contesto, non come prova sul testo AI.",
        en: "Not an AI Act sanction, but part of the same political cycle: Brussels shows it will use teeth on platforms. Read as context, not proof about the AI text.",
      },
      amountEur: 500000000,
      sourceLabel: {
        it: "Commissione europea (DMA)",
        en: "European Commission (DMA)",
      },
      sourceUrl:
        "https://digital-markets-act.ec.europa.eu/commission-finds-apple-and-meta-breach-digital-markets-act-2025-04-23_en",
    },
    {
      id: "e-2025-04-sanction-meta",
      date: "2025-04-23",
      type: "sanction",
      actorId: "meta",
      title: {
        it: "DMA: multa a Meta per “pay or consent”",
        en: "DMA: fine on Meta over “pay or consent”",
      },
      summary: {
        it: "Meta riceve una sanzione per il modello di consenso pubblicitario giudicato non conforme al DMA.",
        en: "Meta is fined over an advertising-consent model found non-compliant with the DMA.",
      },
      detail: {
        it: "Stesso giorno della multa Apple: densità simbolica sull’asse enforcement. Di nuovo: dossier DMA, non AI Act.",
        en: "Same day as the Apple fine: symbolic density on the enforcement axis. Again: DMA file, not AI Act.",
      },
      amountEur: 200000000,
      sourceLabel: {
        it: "Commissione europea (DMA)",
        en: "European Commission (DMA)",
      },
      sourceUrl:
        "https://digital-markets-act.ec.europa.eu/commission-finds-apple-and-meta-breach-digital-markets-act-2025-04-23_en",
    },
    {
      id: "e-2025-08-statement-ai-office",
      date: "2025-07-10",
      type: "milestone",
      personId: "ai-office",
      title: {
        it: "AI Office: Code of Practice per i modelli GPAI",
        en: "AI Office: Code of Practice for GPAI models",
      },
      summary: {
        it: "Pagina ufficiale della Commissione sul codice di condotta per i fornitori di modelli a finalità generali.",
        en: "Official Commission page on the code of practice for general-purpose model providers.",
      },

      quote: {
        it: "Il Codice di condotta per l’IA a finalità generali dettaglia le regole dell’AI Act per i fornitori di modelli GPAI e di modelli GPAI con rischi sistemici.",
        en: "The General-Purpose AI Code of Practice details the AI Act rules for providers of general-purpose AI models and general-purpose AI models with systemic risks.",
      },
      sourceLabel: {
        it: "Commissione europea — GPAI Code of Practice",
        en: "European Commission — GPAI Code of Practice",
      },
      sourceUrl:
        "https://digital-strategy.ec.europa.eu/en/policies/ai-code-practice",
    },
    {
      id: "e-2025-08-02",
      date: "2025-08-02",
      type: "legislative",
      title: {
        it: "Obblighi per i modelli GPAI diventano applicabili",
        en: "GPAI model obligations become applicable",
      },
      summary: {
        it: "A un anno dall’entrata in vigore: trasparenza, copyright e (per i modelli più potenti) valutazioni di rischio sistemico.",
        en: "One year after entry into force: transparency, copyright and — for the most powerful models — systemic-risk assessments.",
      },
      detail: {
        it: "Il nodo GPAI, al centro del lobbying 2023, diventa a produrre obblighi concreti per i fornitori.",
        en: "The GPAI knot at the heart of 2023 lobbying starts producing concrete duties for providers.",
      },
      sourceLabel: {
        it: "AI Act — calendario di applicazione",
        en: "AI Act — application timeline",
      },
      sourceUrl:
        "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    },

    {
      id: "e-2025-openai-spend",
      date: "2025-12-31",
      type: "spending",
      actorId: "openai",
      title: {
        it: "OpenAI: fascia spesa UE €500k–€600k (2025)",
        en: "OpenAI: EU spend band €500k–€600k (2025)",
      },
      summary: {
        it: "Scheda LobbyFacts di OpenAI OpCo, LLC: costi di lobbying dichiarati 500.000–599.999 € per l’anno finanziario 2025.",
        en: "LobbyFacts datacard for OpenAI OpCo, LLC: declared lobbying costs €500,000–€599,999 for financial year 2025.",
      },
      amountEur: 550000,
      detail: {
        it: "Registro ID 672219746759-76. Il midpoint (~€550k) è usato solo per visualizzare la fascia dichiarata.",
        en: "Register ID 672219746759-76. The midpoint (~€550k) is used only to visualise the declared band.",
      },
      sourceLabel: {
        it: "LobbyFacts — OpenAI OpCo, LLC",
        en: "LobbyFacts — OpenAI OpCo, LLC",
      },
      sourceUrl:
        "https://www.lobbyfacts.eu/datacard/openai-opco-llc?rid=672219746759-76",
    },
    {
      id: "e-2026-08-02",
      date: "2026-08-02",
      type: "legislative",
      title: {
        it: "Piena applicazione per molti sistemi ad alto rischio",
        en: "Full application for many high-risk systems",
      },
      summary: {
        it: "A due anni dall’entrata in vigore: obblighi estesi per sistemi di IA ad alto rischio in settori regolati.",
        en: "Two years after entry into force: extended duties for high-risk AI systems in regulated sectors.",
      },
      detail: {
        it: "La timeline non è più “come è nata la legge”, ma “come si fa rispettare”.",
        en: "The timeline is no longer only “how the law was born”, but “how it is enforced”.",
      },
      sourceLabel: {
        it: "AI Act — calendario di applicazione",
        en: "AI Act — application timeline",
      },
      sourceUrl:
        "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
    },
    {
      id: "e-2026-09-today",
      date: "2026-09-16",
      type: "milestone",
      title: {
        it: "Oggi: enforcement in corso",
        en: "Today: enforcement underway",
      },
      summary: {
        it: "La storia continua: codici di condotta, indagini, linee guida e lobbying sull’interpretazione delle regole.",
        en: "The story continues: codes of practice, investigations, guidance and lobbying over how the rules are read.",
      },
      detail: {
        it: "Segno aggiorna questa timeline man mano che emergono fatti verificabili. I fatti successivi vanno aggiunti solo con fonte primaria e link. Torna per il digest e le nuove tappe.",
        en: "Segno updates this timeline as verifiable facts emerge. Later facts should be added only with a primary source and link. Come back for the digest and new milestones.",
      },
      sourceLabel: {
        it: "EUR-Lex — Regolamento (UE) 2024/1689",
        en: "EUR-Lex — Regulation (EU) 2024/1689",
      },
      sourceUrl: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    },
  ],
};


export const sentimentTheme: TimelineTheme = {
  id: "sentiment",
  slug: "sentiment",
  name: {
    it: "Sentiment IA",
    en: "AI Sentiment",
  },
  shortName: "Sentiment",
  period: {
    it: "2021 — oggi",
    en: "2021 — today",
  },
  intro: {
    it: "Tono pubblico dei leader sull’IA — ricostruito solo da citazioni verificate — e, sullo stesso asse, incontri, spese e passaggi delle regole europee. I titoli dei giornali restano in un diario a parte, fuori dalla curva.",
    en: "Public tone from AI leaders — drawn only from verified quotes — and, on the same axis, meetings, spend and EU rule-making steps. Headlines stay in a separate diary, off the curve.",
  },
  disclaimer: {
    it: "Una sola lettura sulla curva: i pin con citazione, ciascuno una lettura editoriale di quella frase. Le voci senza citazione restano nel diario automatico, con link alla fonte, e non spostano la curva: il tono di un titolo non è la posizione della persona che nomina. Gli altri pin (incontri, spese, voti) sono contesto verificabile: la vicinanza nel tempo non dimostra causalità.",
    en: "One reading on the curve: pins with a quote, each an editorial reading of that sentence. Entries without a quote stay in the automatic diary, with a link to the source, and never move the curve: the tone of a headline is not the stance of the person it mentions. Other pins (meetings, spend, votes) are verifiable context: temporal proximity does not prove causation.",
  },
  filterTypes: [
    "statement",
    "legislative",
    "meeting",
    "spending",
    "milestone",
    "sanction",
  ],
  showSentiment: true,
  actors: lobbyActors,
  people: sentimentPeople,
  events: [
    {
      id: "s-2021-03-altman-moore",
      date: "2021-03-16",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "Altman: “Moore’s Law for Everything”",
        en: "Altman: “Moore’s Law for Everything”",
      },
      summary: {
        it: "Saggio pre-ChatGPT: l’IA farà sempre più lavoro umano e sposterà potere dal lavoro al capitale — ottimismo radicale con richiamo alla policy.",
        en: "Pre-ChatGPT essay: AI will do more and more human work and shift power from labour to capital — radical optimism with a policy call.",
      },
      quote: {
        it: "Software that can think and learn will do more and more of the work that people now do. Even more power will shift from labor to capital.",
        en: "Software that can think and learn will do more and more of the work that people now do. Even more power will shift from labor to capital.",
      },
      sourceLabel: {
        it: "Sam Altman — Moore’s Law for Everything",
        en: "Sam Altman — Moore’s Law for Everything",
      },
      sourceUrl: "https://moores.samaltman.com/",
    },
    {
      id: "s-2022-11-chatgpt",
      date: "2022-11-30",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "ChatGPT: parte la curva di adozione di massa",
        en: "ChatGPT: mass adoption curve begins",
      },
      summary: {
        it: "OpenAI lancia ChatGPT. Il tono pubblico dei leader big tech entra in una fase di opportunità accelerata.",
        en: "OpenAI launches ChatGPT. Big-tech leaders’ public tone enters an accelerated opportunity phase.",
      },
      quote: {
        it: "We’ve trained a model called ChatGPT which interacts in a conversational way.",
        en: "We’ve trained a model called ChatGPT which interacts in a conversational way.",
      },
      sourceLabel: {
        it: "OpenAI — Introducing ChatGPT",
        en: "OpenAI — Introducing ChatGPT",
      },
      sourceUrl: "https://openai.com/index/chatgpt/",
    },
    {
      id: "s-2023-02-altman-agi",
      date: "2023-02-24",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "caution",
      title: {
        it: "Altman: “Planning for AGI” — cautela crescente",
        en: "Altman: “Planning for AGI” — growing caution",
      },
      summary: {
        it: "Post OpenAI pre-GPT-4: upside enorme, ma rischio esistenziale trattato come reale — tono di stewarding e deployment graduale.",
        en: "OpenAI post before GPT-4: huge upside, but existential risk treated as real — stewarding and gradual-deployment tone.",
      },
      quote: {
        it: "As our systems get closer to AGI, we are becoming increasingly cautious with the creation and deployment of our models… we are going to operate as if these risks are existential.",
        en: "As our systems get closer to AGI, we are becoming increasingly cautious with the creation and deployment of our models… we are going to operate as if these risks are existential.",
      },
      sourceLabel: {
        it: "OpenAI — Planning for AGI and beyond",
        en: "OpenAI — Planning for AGI and beyond",
      },
      sourceUrl: "https://openai.com/index/planning-for-agi-and-beyond/",
    },
    {
      id: "s-2023-03-huang-gtc",
      date: "2023-03-21",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      sentiment: "optimism",
      title: {
        it: "Huang al GTC: “iPhone moment” dell’IA",
        en: "Huang at GTC: AI’s “iPhone moment”",
      },
      summary: {
        it: "Keynote NVIDIA: ChatGPT come svolta di piattaforma — picco di ottimismo industriale, stesso mese della lettera “pause”.",
        en: "NVIDIA keynote: ChatGPT as a platform breakthrough — industrial optimism peak, same month as the “pause” letter.",
      },
      quote: {
        it: "We are at the iPhone moment of AI.",
        en: "We are at the iPhone moment of AI.",
      },
      sourceLabel: {
        it: "NVIDIA Blog — GTC keynote wrap-up (marzo 2023)",
        en: "NVIDIA Blog — GTC keynote wrap-up (March 2023)",
      },
      sourceUrl: "https://blogs.nvidia.com/blog/gtc-keynote-spring-2023/",
    },
    {
      id: "s-2023-03-musk",
      date: "2023-03-22",
      type: "statement",
      actorId: "xai",
      personId: "musk",
      sentiment: "alarm",
      title: {
        it: "Musk firma l’appello a “mettere in pausa” i modelli giganti",
        en: "Musk signs the call to “pause” giant AI experiments",
      },
      summary: {
        it: "Lettera aperta Future of Life Institute: pausa di almeno 6 mesi sull’addestramento di sistemi più potenti di GPT-4.",
        en: "Future of Life Institute open letter: pause of at least 6 months on training systems more powerful than GPT-4.",
      },
      quote: {
        it: "We call on all AI labs to immediately pause for at least 6 months the training of AI systems more powerful than GPT-4.",
        en: "We call on all AI labs to immediately pause for at least 6 months the training of AI systems more powerful than GPT-4.",
      },
      sourceLabel: {
        it: "Future of Life Institute — open letter",
        en: "Future of Life Institute — open letter",
      },
      sourceUrl:
        "https://futureoflife.org/open-letter/pause-giant-ai-experiments/",
    },
    {
      id: "s-2023-04-pichai-60min",
      date: "2023-04-16",
      type: "statement",
      actorId: "google",
      personId: "pichai",
      sentiment: "optimism",
      title: {
        it: "Pichai a 60 Minutes: più profonda di fuoco ed elettricità",
        en: "Pichai on 60 Minutes: more profound than fire or electricity",
      },
      summary: {
        it: "CEO Google: l’IA come tecnologia più profonda nella storia umana — tono di scala storica, non solo prodotto.",
        en: "Google’s CEO: AI as the most profound technology in human history — civilisational scale, not just product talk.",
      },
      quote: {
        it: "I’ve always thought of AI as the most profound technology humanity is working on—more profound than fire or electricity or anything that we’ve done in the past.",
        en: "I’ve always thought of AI as the most profound technology humanity is working on—more profound than fire or electricity or anything that we’ve done in the past.",
      },
      sourceLabel: {
        it: "Fortune — copertura intervista 60 Minutes (aprile 2023)",
        en: "Fortune — coverage of 60 Minutes interview (April 2023)",
      },
      sourceUrl:
        "https://fortune.com/2023/04/17/sundar-pichai-a-i-more-profound-than-fire-electricity/",
    },
    {
      id: "s-2023-05-pichai-io",
      date: "2023-05-10",
      type: "statement",
      actorId: "google",
      personId: "pichai",
      sentiment: "optimism",
      title: {
        it: "Pichai a Google I/O: IA “helpful for everyone”",
        en: "Pichai at Google I/O: AI “helpful for everyone”",
      },
      summary: {
        it: "Keynote I/O 2023: framing di missione e opportunità — tono di ottimismo di prodotto dopo mesi di allarme pubblico.",
        en: "I/O 2023 keynote: mission and opportunity framing — product optimism after months of public alarm.",
      },
      quote: {
        it: "Looking ahead, making AI helpful for everyone is the most profound way we’ll advance our mission.",
        en: "Looking ahead, making AI helpful for everyone is the most profound way we’ll advance our mission.",
      },
      sourceLabel: {
        it: "Google Blog — I/O 2023 keynote",
        en: "Google Blog — I/O 2023 keynote",
      },
      sourceUrl:
        "https://blog.google/technology/ai/google-io-2023-keynote-sundar-pichai/",
    },
    {
      id: "s-2023-05-altman-senate",
      date: "2023-05-16",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "caution",
      title: {
        it: "Altman al Senato USA: “se va male, può andare molto male”",
        en: "Altman to US Senate: “if it goes wrong, it can go quite wrong”",
      },
      summary: {
        it: "In audizione chiede guardrail pubblici e ammette rischi gravi — tono di cautela regolatoria, non solo hype.",
        en: "In a hearing he asks for public guardrails and admits severe risks — a regulatory-caution tone, not only hype.",
      },
      quote: {
        it: "I think if this technology goes wrong, it can go quite wrong, and we want to be vocal about that.",
        en: "I think if this technology goes wrong, it can go quite wrong, and we want to be vocal about that.",
      },
      sourceLabel: {
        it: "NPR — coverage of Senate AI hearing, 16 maggio 2023",
        en: "NPR — coverage of Senate AI hearing, 16 May 2023",
      },
      sourceUrl:
        "https://www.npr.org/2023/05/16/1176508612/a-leader-in-artificial-intelligence-is-urging-congress-to-regulate-it",
    },
    {
      id: "s-2023-05-nadella",
      date: "2023-05-23",
      type: "statement",
      actorId: "microsoft",
      personId: "nadella",
      sentiment: "optimism",
      title: {
        it: "Nadella a Build: dall’“bicicletta” al “motore a vapore”",
        en: "Nadella at Build: from “bicycle” to “steam engine”",
      },
      summary: {
        it: "Keynote Microsoft Build 2023: ChatGPT come upgrade di scala per la computazione — tono di opportunità industriale.",
        en: "Microsoft Build 2023 keynote: ChatGPT as a scale upgrade for computing — an industrial-opportunity tone.",
      },
      quote: {
        it: "With the launch of ChatGPT, computing went from a “bicycle for the mind” to a “steam engine for the mind.”",
        en: "With the launch of ChatGPT, computing went from a “bicycle for the mind” to a “steam engine for the mind.”",
      },
      detail: {
        it: "Testo ripreso dal post LinkedIn di Nadella che adatta i remarks di Build 2023.",
        en: "Wording from Nadella’s LinkedIn post adapting his Build 2023 remarks.",
      },
      sourceLabel: {
        it: "Satya Nadella — LinkedIn (Build 2023)",
        en: "Satya Nadella — LinkedIn (Build 2023)",
      },
      sourceUrl:
        "https://www.linkedin.com/pulse/5-new-developer-opportunities-ai-era-satya-nadella",
    },
    {
      id: "s-2023-05-altman",
      date: "2023-05-24",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "deregulation",
      title: {
        it: "Altman: l’AI Act UE rischia di “sovra-regolare”",
        en: "Altman: the EU AI Act risks “over-regulating”",
      },
      summary: {
        it: "Durante il tour europeo, il CEO di OpenAI chiama “over-regulating” la bozza e evoca l’ipotesi di lasciare l’UE.",
        en: "During his European tour, OpenAI’s CEO calls the draft “over-regulating” and floats leaving the EU.",
      },
      quote: {
        it: "The current draft of the EU AI Act would be over-regulating, but we have heard it’s going to get pulled back.",
        en: "The current draft of the EU AI Act would be over-regulating, but we have heard it’s going to get pulled back.",
      },
      sourceLabel: {
        it: "Reuters, 25 maggio 2023",
        en: "Reuters, 25 May 2023",
      },
      sourceUrl:
        "https://www.reuters.com/technology/openai-ceos-threat-quit-eu-draws-lawmaker-backlash-2023-05-25/",
    },
    {
      id: "s-2023-05-cais",
      date: "2023-05-30",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "alarm",
      title: {
        it: "Dichiarazione sul rischio di estinzione da IA",
        en: "Statement on AI extinction risk",
      },
      summary: {
        it: "Center for AI Safety: Altman, Hassabis, Amodei e altri firmano che mitigare il rischio di estinzione da IA deve essere priorità globale.",
        en: "Center for AI Safety: Altman, Hassabis, Amodei and others sign that mitigating AI extinction risk should be a global priority.",
      },
      quote: {
        it: "Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.",
        en: "Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.",
      },
      detail: {
        it: "Dichiarazione collettiva; Altman è tra i firmatari noti. Stesso asse temporale del dibattito post-ChatGPT sul rischio esistenziale.",
        en: "Collective statement; Altman is among the notable signatories. Same temporal axis as the post-ChatGPT existential-risk debate.",
      },
      sourceLabel: {
        it: "Center for AI Safety — Statement on AI Risk",
        en: "Center for AI Safety — Statement on AI Risk",
      },
      sourceUrl: "https://www.safe.ai/work/statement-on-ai-risk",
    },
    {
      id: "s-2023-07-zuck-llama2",
      date: "2023-07-18",
      type: "statement",
      actorId: "meta",
      personId: "zuckerberg",
      sentiment: "open_source",
      title: {
        it: "Zuckerberg: Llama 2 open source per ricerca e commercial use",
        en: "Zuckerberg: Llama 2 open source for research and commercial use",
      },
      summary: {
        it: "Meta rilascia Llama 2 con licenza commerciale — prima grande scommessa pubblica sull’open come vantaggio di sicurezza e innovazione.",
        en: "Meta releases Llama 2 with a commercial licence — first major public bet on openness as a safety and innovation advantage.",
      },
      quote: {
        it: "Open source drives innovation because it enables many more developers to build with new technology. It also improves safety and security because when software is open, more people can scrutinize it.",
        en: "Open source drives innovation because it enables many more developers to build with new technology. It also improves safety and security because when software is open, more people can scrutinize it.",
      },
      sourceLabel: {
        it: "Meta — Llama 2 announcement (luglio 2023)",
        en: "Meta — Llama 2 announcement (July 2023)",
      },
      sourceUrl: "https://about.fb.com/news/2023/07/llama-2/",
    },
    {
      id: "s-2023-07-amodei",
      date: "2023-07-25",
      type: "statement",
      actorId: "anthropic",
      personId: "amodei",
      sentiment: "caution",
      title: {
        it: "Amodei al Senato USA: test e audit prima del rilascio",
        en: "Amodei to US Senate: test and audit before release",
      },
      summary: {
        it: "In audizione, il CEO di Anthropic chiede una batteria rigorosa di test di sicurezza — anche da terzi e esperti di sicurezza nazionale.",
        en: "In a hearing, Anthropic’s CEO calls for a rigorous battery of safety tests — including third parties and national-security experts.",
      },
      quote: {
        it: "New AI models should have to pass a rigorous battery of safety tests before they can be released to the public at all, including tests by third parties and national security experts in Government.",
        en: "New AI models should have to pass a rigorous battery of safety tests before they can be released to the public at all, including tests by third parties and national security experts in Government.",
      },
      sourceLabel: {
        it: "US Senate Judiciary — hearing 25 luglio 2023",
        en: "US Senate Judiciary — hearing 25 July 2023",
      },
      sourceUrl:
        "https://www.judiciary.senate.gov/committee-activity/hearings/oversight-of-ai-principles-for-regulation",
    },
    {
      id: "s-2023-11-altman-apec",
      date: "2023-11-16",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "deregulation",
      title: {
        it: "Altman ad APEC: modelli attuali “senza heavy regulation”",
        en: "Altman at APEC: current models “don’t need heavy regulation”",
      },
      summary: {
        it: "Panel APEC il giorno prima dell’uscita da OpenAI: tecnologia “most transformative”, ma regolazione pesante rimandata alle generazioni future.",
        en: "APEC panel the day before his OpenAI ouster: “most transformative” tech, but heavy regulation deferred to later generations.",
      },
      quote: {
        it: "It’s a hard message to explain to people that current models are fine. We don’t need heavy regulation here. Probably not even for the next couple of generations.",
        en: "It’s a hard message to explain to people that current models are fine. We don’t need heavy regulation here. Probably not even for the next couple of generations.",
      },
      sourceLabel: {
        it: "SF Standard — APEC CEO Summit transcript (16 nov 2023)",
        en: "SF Standard — APEC CEO Summit transcript (16 Nov 2023)",
      },
      sourceUrl:
        "https://sfstandard.com/2023/11/17/openai-sam-altman-fired-apec-talk/",
    },
    {
      id: "s-2024-03-amodei-claude3",
      date: "2024-03-04",
      type: "statement",
      actorId: "anthropic",
      personId: "amodei",
      sentiment: "optimism",
      title: {
        it: "Amodei: Claude 3 Opus ai “outer limits”",
        en: "Amodei: Claude 3 Opus at the “outer limits”",
      },
      summary: {
        it: "Lancio Claude 3: Anthropic rivendica frontier capability — spostamento dal solo safety-first verso performance competitiva.",
        en: "Claude 3 launch: Anthropic claims frontier capability — a shift from safety-only framing toward competitive performance.",
      },
      quote: {
        it: "Opus shows us the outer limits of what’s possible with generative AI.",
        en: "Opus shows us the outer limits of what’s possible with generative AI.",
      },
      detail: {
        it: "In interviste Amodei lo chiama anche “the Rolls-Royce of models”; qui usiamo il wording del post ufficiale Anthropic.",
        en: "In interviews Amodei also called it “the Rolls-Royce of models”; here we use Anthropic’s official post wording.",
      },
      sourceLabel: {
        it: "Anthropic — Introducing the next generation of Claude",
        en: "Anthropic — Introducing the next generation of Claude",
      },
      sourceUrl: "https://www.anthropic.com/news/claude-3-family",
    },
    {
      id: "s-2024-06-huang",
      date: "2024-06-02",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      sentiment: "optimism",
      title: {
        it: "Huang a Computex: “l’IA è una nuova rivoluzione industriale”",
        en: "Huang at Computex: “AI is a new industrial revolution”",
      },
      summary: {
        it: "Keynote Computex 2024: NVIDIA inquadra l’IA come svolta industriale legata al compute.",
        en: "Computex 2024 keynote: NVIDIA frames AI as an industrial turn tied to compute.",
      },
      quote: {
        it: "AI is a new industrial revolution.",
        en: "AI is a new industrial revolution.",
      },
      sourceLabel: {
        it: "NVIDIA — Computex 2024 keynote",
        en: "NVIDIA — Computex 2024 keynote",
      },
      sourceUrl: "https://nvidianews.nvidia.com/news/nvidia-computex-2024",
    },
    {
      id: "s-2024-07-zuck",
      date: "2024-07-23",
      type: "statement",
      actorId: "meta",
      personId: "zuckerberg",
      sentiment: "open_source",
      title: {
        it: "Zuckerberg: Llama e la scommessa “open source”",
        en: "Zuckerberg: Llama and the “open source” bet",
      },
      summary: {
        it: "Meta rilancia la narrativa open su Llama — tono di apertura come vantaggio competitivo e di ecosistema.",
        en: "Meta doubles down on an open Llama narrative — openness as competitive and ecosystem advantage.",
      },
      quote: {
        it: "Open source AI is the path forward.",
        en: "Open source AI is the path forward.",
      },
      detail: {
        it: "Titolo/tesi del post ufficiale Meta sul rilascio open; verificare il wording aggiornato sul blog.",
        en: "Title/thesis of Meta’s official open-release post; verify updated wording on the blog.",
      },
      sourceLabel: {
        it: "Meta — Open Source AI Is the Path Forward",
        en: "Meta — Open Source AI Is the Path Forward",
      },
      sourceUrl:
        "https://about.fb.com/news/2024/07/open-source-ai-is-the-path-forward/",
    },
    {
      id: "s-2024-10-amodei",
      date: "2024-10-11",
      type: "statement",
      actorId: "anthropic",
      personId: "amodei",
      sentiment: "optimism",
      title: {
        it: "Amodei: “Machines of Loving Grace” e l’upside radicale",
        en: "Amodei: “Machines of Loving Grace” and radical upside",
      },
      summary: {
        it: "Essay pubblico: upside sottostimato quanto i rischi — spostamento verso una visione positiva condizionata alla gestione dei rischi.",
        en: "Public essay: upside as underestimated as the risks — a shift toward conditional positive vision if risks are managed.",
      },
      quote: {
        it: "I think that most people are underestimating just how radical the upside of AI could be, just as I think most people are underestimating how bad the risks could be.",
        en: "I think that most people are underestimating just how radical the upside of AI could be, just as I think most people are underestimating how bad the risks could be.",
      },
      sourceLabel: {
        it: "Dario Amodei — Machines of Loving Grace (ottobre 2024)",
        en: "Dario Amodei — Machines of Loving Grace (October 2024)",
      },
      sourceUrl: "https://darioamodei.com/machines-of-loving-grace",
    },
    {
      id: "s-2025-01-altman-reflections",
      date: "2025-01-05",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "Altman: “sappiamo come costruire l’AGI”",
        en: "Altman: “we know how to build AGI”",
      },
      summary: {
        it: "Post Reflections: fiducia su AGI e agenti nel 2025, con richiamo a procedere con grande cura verso la superintelligenza.",
        en: "Reflections post: confidence on AGI and 2025 agents, with a call to proceed with great care toward superintelligence.",
      },
      quote: {
        it: "We are now confident we know how to build AGI as we have traditionally understood it. We believe that, in 2025, we may see the first AI agents “join the workforce”.",
        en: "We are now confident we know how to build AGI as we have traditionally understood it. We believe that, in 2025, we may see the first AI agents “join the workforce”.",
      },
      sourceLabel: {
        it: "Sam Altman — Reflections",
        en: "Sam Altman — Reflections",
      },
      sourceUrl: "https://blog.samaltman.com/reflections",
    },
    {
      id: "s-2025-01-huang-ces",
      date: "2025-01-06",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      sentiment: "optimism",
      title: {
        it: "Huang al CES 2025: “plasmare l’era dell’IA”",
        en: "Huang at CES 2025: “shape the age of AI”",
      },
      summary: {
        it: "Annuncio Project DIGITS: supercomputer AI personale — tono di democratizzazione del compute e di mainstream industriale.",
        en: "Project DIGITS announcement: personal AI supercomputer — democratising compute and industrial mainstream tone.",
      },
      quote: {
        it: "AI will be mainstream in every application for every industry… empowers them to engage and shape the age of AI.",
        en: "AI will be mainstream in every application for every industry… empowers them to engage and shape the age of AI.",
      },
      sourceLabel: {
        it: "NVIDIA Newsroom — Project DIGITS / CES 2025",
        en: "NVIDIA Newsroom — Project DIGITS / CES 2025",
      },
      sourceUrl:
        "https://nvidianews.nvidia.com/news/nvidia-puts-grace-blackwell-on-every-desk-and-at-every-ai-developers-fingertips",
    },
    {
      id: "s-2025-01-hassabis",
      date: "2025-01-20",
      type: "statement",
      actorId: "google",
      personId: "hassabis",
      sentiment: "caution",
      title: {
        it: "Hassabis: AGI vicina, rischi ancora aperti",
        en: "Hassabis: AGI near, risks still open",
      },
      summary: {
        it: "Intervista ZEIT post-Nobel: benefici enormi ma rischi tecnici e geopolitici irrisolti — tono di cautela scientifica.",
        en: "ZEIT interview after the Nobel: huge benefits but unresolved technical and geopolitical risks — scientific caution.",
      },
      quote: {
        it: "There is risk in that… we don’t know yet. We might get lucky and it is easy to solve the technical issues, but we don’t know.",
        en: "There is risk in that… we don’t know yet. We might get lucky and it is easy to solve the technical issues, but we don’t know.",
      },
      detail: {
        it: "Parafrasi stretta dall’intervista inglese ZEIT (gennaio 2025); verificare il wording completo sulla pagina.",
        en: "Close paraphrase from ZEIT’s English interview (January 2025); verify full wording on the page.",
      },
      sourceLabel: {
        it: "DIE ZEIT — Demis Hassabis interview (EN)",
        en: "DIE ZEIT — Demis Hassabis interview (EN)",
      },
      sourceUrl:
        "https://www.zeit.de/digital/internet/2025-01/demis-hassabis-nobel-prize-artificial-intelligence-deepmind-english",
    },
    {
      id: "s-2025-01-altman-stargate",
      date: "2025-01-21",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "Altman: Stargate “the most important project of this era”",
        en: "Altman: Stargate “the most important project of this era”",
      },
      summary: {
        it: "Annuncio infrastruttura da 500 miliardi con SoftBank/Oracle: picco di ottimismo industriale e geopolitico sull’AGI “made in USA”.",
        en: "$500B infrastructure announcement with SoftBank/Oracle: peak industrial and geopolitical optimism on AGI “made in the USA”.",
      },
      quote: {
        it: "I think this will be the most important project of this era… for AGI to get built here, to create hundreds of thousands of jobs.",
        en: "I think this will be the most important project of this era… for AGI to get built here, to create hundreds of thousands of jobs.",
      },
      detail: {
        it: "Citazione dai remarks alla Casa Bianca; il post OpenAI descrive il progetto e l’investimento.",
        en: "Quote from White House remarks; OpenAI’s post describes the project and investment.",
      },
      sourceLabel: {
        it: "OpenAI — Announcing The Stargate Project",
        en: "OpenAI — Announcing The Stargate Project",
      },
      sourceUrl: "https://openai.com/index/announcing-the-stargate-project/",
    },
    {
      id: "s-2025-03-huang-gtc",
      date: "2025-03-18",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      sentiment: "optimism",
      title: {
        it: "Huang al GTC 2025: reasoning e agentic AI",
        en: "Huang at GTC 2025: reasoning and agentic AI",
      },
      summary: {
        it: "Blackwell Ultra: salto di scala su reasoning e agentic — tono di accelerazione industriale del compute.",
        en: "Blackwell Ultra: scale jump for reasoning and agentic AI — industrial compute-acceleration tone.",
      },
      quote: {
        it: "AI has made a giant leap — reasoning and agentic AI demand orders of magnitude more computing performance.",
        en: "AI has made a giant leap — reasoning and agentic AI demand orders of magnitude more computing performance.",
      },
      sourceLabel: {
        it: "NVIDIA Newsroom — Blackwell Ultra / GTC 2025",
        en: "NVIDIA Newsroom — Blackwell Ultra / GTC 2025",
      },
      sourceUrl:
        "https://nvidianews.nvidia.com/news/nvidia-blackwell-ultra-ai-factory-platform-paves-way-for-age-of-ai-reasoning",
    },
    {
      id: "s-2025-07-altman-softbank",
      date: "2025-07-16",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "Altman a SoftBank World: domanda di “intelligenza” senza fine",
        en: "Altman at SoftBank World: endless demand for “intelligence”",
      },
      summary: {
        it: "Sessione con Masa Son: scaling e domanda percepita come illimitata — picco di ottimismo industriale 2025.",
        en: "Session with Masa Son: scaling and demand framed as effectively unlimited — a 2025 industrial-optimism peak.",
      },
      quote: {
        it: "As we drive the cost of AI down, more people want to use it… And the demand for intelligence in the world just seems to be huge.",
        en: "As we drive the cost of AI down, more people want to use it… And the demand for intelligence in the world just seems to be huge.",
      },
      sourceLabel: {
        it: "The Japan Times — SoftBank World 2025 (16 luglio 2025)",
        en: "The Japan Times — SoftBank World 2025 (16 July 2025)",
      },
      sourceUrl:
        "https://www.japantimes.co.jp/business/2025/07/16/companies/masayoshi-son-sam-altman-ai/",
    },
    {
      id: "s-2026-02-hassabis-bbc",
      date: "2026-02-19",
      type: "statement",
      actorId: "google",
      personId: "hassabis",
      sentiment: "caution",
      title: {
        it: "Hassabis alla BBC: serve ricerca urgente sui rischi",
        en: "Hassabis to BBC: urgent research needed on AI threats",
      },
      summary: {
        it: "AI Impact Summit (Delhi): bad actors e perdita di controllo — richiesta di guardrail robusti e “smart regulation”.",
        en: "AI Impact Summit (Delhi): bad actors and loss of control — call for robust guardrails and “smart regulation”.",
      },
      quote: {
        it: "More research needs to be done urgently… how do we make sure we can build robust enough guard rails to keep them doing what we want them to do?",
        en: "More research needs to be done urgently… how do we make sure we can build robust enough guard rails to keep them doing what we want them to do?",
      },
      detail: {
        it: "Citazione ricostruita da coverage BBC / video dell’intervista al summit; verificare il wording esatto sul pezzo.",
        en: "Quote reconstructed from BBC coverage / interview video at the summit; verify exact wording in the piece.",
      },
      sourceLabel: {
        it: "BBC News — Hassabis on AI threats",
        en: "BBC News — Hassabis on AI threats",
      },
      sourceUrl: "https://www.bbc.co.uk/news/articles/c0q3g0ln274o",
    },
    {
      id: "s-2025-10-fli-superintelligence",
      date: "2025-10-22",
      type: "statement",
      personId: "bengio",
      sentiment: "alarm",
      title: {
        it: "Bengio, Hinton e 800+ firmatari: “No alla superintelligenza”",
        en: "Bengio, Hinton and 800+ signatories: “Prohibit superintelligence”",
      },
      summary: {
        it: "Future of Life Institute: non una semplice pausa, ma una richiesta di divieto globale allo sviluppo della superintelligenza, da non revocare prima del consenso scientifico e dell’adesione pubblica. Tra i firmatari Bengio, Hinton e Stuart Russell.",
        en: "Future of Life Institute: not a mere pause but a call for a global prohibition on developing superintelligence, not lifted before scientific consensus and public buy-in. Signatories include Bengio, Hinton and Stuart Russell.",
      },
      quote: {
        it: "We call for a prohibition on the development of superintelligence, not lifted before there is broad scientific consensus that it will be done safely and controllably, and strong public buy-in.",
        en: "We call for a prohibition on the development of superintelligence, not lifted before there is broad scientific consensus that it will be done safely and controllably, and strong public buy-in.",
      },
      sourceLabel: {
        it: "Future of Life Institute — Statement on Superintelligence (22 ottobre 2025)",
        en: "Future of Life Institute — Statement on Superintelligence (22 October 2025)",
      },
      sourceUrl: "https://superintelligence-statement.org/",
    },
    {
      id: "s-2026-01-hassabis-davos",
      date: "2026-01-23",
      type: "statement",
      actorId: "google",
      personId: "hassabis",
      sentiment: "caution",
      title: {
        it: "Hassabis a Davos: “siamo ancora lontanissimi dall’AGI”",
        en: "Hassabis at Davos: “nowhere near human-level AGI”",
      },
      summary: {
        it: "WEF: i sistemi attuali non sono AGI, qualunque problema di Erdős risolvano. Stima del 50% entro il decennio, ma con la necessità di altri uno o due salti scientifici.",
        en: "WEF: today’s systems are not AGI, however many Erdős problems they solve. A 50% estimate within the decade, but only with one or two further breakthroughs.",
      },
      quote: {
        it: "Today’s systems are nowhere near human-level artificial general intelligence. It doesn’t matter how many Erdős problems they solve.",
        en: "Today’s systems are nowhere near human-level artificial general intelligence. It doesn’t matter how many Erdős problems they solve.",
      },
      detail: {
        it: "Citazione ricostruita dal resoconto Fortune del panel di Davos: il primo periodo è virgolettato nel pezzo, la frase su Erdős proviene dallo stesso intervento.",
        en: "Quote reconstructed from Fortune’s account of the Davos panel: the first sentence is quoted in the piece, the Erdős line comes from the same remarks.",
      },
      sourceLabel: {
        it: "Fortune — AI luminaries at Davos clash (23 gennaio 2026)",
        en: "Fortune — AI luminaries at Davos clash (23 January 2026)",
      },
      sourceUrl:
        "https://fortune.com/2026/01/23/deepmind-demis-hassabis-anthropic-dario-amodei-yann-lecun-ai-davos/",
    },
    {
      id: "s-2026-02-modi-summit",
      date: "2026-02-19",
      type: "statement",
      personId: "modi",
      sentiment: "optimism",
      title: {
        it: "Modi al summit di Delhi: l’IA come “bene comune globale”",
        en: "Modi at the Delhi summit: AI as a “global common good”",
      },
      summary: {
        it: "India AI Impact Summit: visione MANAV, appello a democratizzare l’IA e a standard globali. L’IA come moltiplicatore per il Sud del mondo, non come arma strategica chiusa.",
        en: "India AI Impact Summit: the MANAV vision, a call to democratise AI and to set global standards. AI as a multiplier for the Global South, not a closed strategic weapon.",
      },
      quote: {
        it: "AI must not reduce human beings to mere data points or raw material. Therefore, AI must be democratized. It must become a medium of inclusion and empowerment, especially across the Global South.",
        en: "AI must not reduce human beings to mere data points or raw material. Therefore, AI must be democratized. It must become a medium of inclusion and empowerment, especially across the Global South.",
      },
      sourceLabel: {
        it: "Primo ministro dell’India — Discorso all’India AI Impact Summit (19 febbraio 2026)",
        en: "Prime Minister of India — Address at the India AI Impact Summit (19 February 2026)",
      },
      sourceUrl: "https://www.pmindia.gov.in/en/news_updates/pms-address-at-india-ai-impact-summit-2026/",
    },
    {
      id: "s-2026-05-mensch-assemblee",
      date: "2026-05-12",
      type: "statement",
      actorId: "mistral",
      personId: "mensch",
      sentiment: "caution",
      title: {
        it: "Mensch all’Assemblea: «On va devenir un État vassal»",
        en: "Mensch to the French Assembly: “On va devenir un État vassal”",
      },
      summary: {
        it: "Audizione sulla sovranità digitale: senza infrastrutture, energia e domanda pubblica, l’Europa dipenderà dagli USA. «La réglementation favorise les gros», avverte il CEO di Mistral.",
        en: "Hearing on digital sovereignty: without infrastructure, energy and public procurement, Europe will depend on the US. “La réglementation favorise les gros,” warns Mistral’s CEO.",
      },
      quote: {
        it: "On va devenir un État vassal.",
        en: "On va devenir un État vassal.",
      },
      sourceLabel: {
        it: "Assemblée nationale — compte rendu n° 42, audizione di Arthur Mensch (12 maggio 2026)",
        en: "Assemblée nationale — compte rendu n° 42, Arthur Mensch hearing (12 May 2026)",
      },
      sourceUrl:
        "https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cenum/l17cenum2526042_compte-rendu",
    },
    {
      id: "s-2026-06-lecun-vivatech",
      date: "2026-06-17",
      type: "statement",
      personId: "lecun",
      sentiment: "open_source",
      title: {
        it: "LeCun a VivaTech: la concentrazione crea una “monoculture”",
        en: "LeCun at VivaTech: concentration creates a “monoculture”",
      },
      summary: {
        it: "Il co-fondatore di AMI Labs contesta i modelli linguistici come unica via e difende un ecosistema aperto: pochi attori non devono decidere come miliardi di persone accedono all’informazione.",
        en: "The AMI Labs co-founder challenges language models as the only path and defends an open ecosystem: a few players should not decide how billions of people access information.",
      },
      quote: {
        it: "That creates this monoculture.",
        en: "That creates this monoculture.",
      },
      sourceLabel: {
        it: "VivaTech — Beyond Language Models: Yann LeCun’s Vision (VivaTech 2026)",
        en: "VivaTech — Beyond Language Models: Yann LeCun’s Vision (VivaTech 2026)",
      },
      sourceUrl:
        "https://vivatech.com/news/beyond-language-models-yann-le-cun-s-vision-for-the-future-of-ai",
    },
    {
      id: "s-2026-08-altman-time",
      date: "2026-08-26",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "optimism",
      title: {
        it: "Altman a TIME: il modello che “inventa cose nuove”",
        en: "Altman to TIME: the model that “invents new things”",
      },
      summary: {
        it: "Profilo “Inside OpenAI’s Reboot”: presentando la famiglia Astra, Altman la descrive come il primo modello capace di scoprire conoscenza nuova — un salto che avvicina l’AGI.",
        en: "“Inside OpenAI’s Reboot” profile: previewing the Astra family, Altman calls it the first model able to discover new knowledge — a leap that brings AGI closer.",
      },
      quote: {
        it: "I expect this will be the first model where the model actually invents new things in a way that matters. That’s a very AGI-like thing.",
        en: "I expect this will be the first model where the model actually invents new things in a way that matters. That’s a very AGI-like thing.",
      },
      sourceLabel: {
        it: "TIME — Inside OpenAI’s Reboot (26 agosto 2026)",
        en: "TIME — Inside OpenAI’s Reboot (26 August 2026)",
      },
      sourceUrl: "https://time.com/article/2026/08/26/openai-sam-altman-interview/",
    },
    {
      id: "s-2026-09-coxon-resignation",
      date: "2026-09-08",
      type: "statement",
      personId: "coxon",
      sentiment: "alarm",
      title: {
        it: "Coxon lascia Anthropic: “stanno giocando con le nostre vite”",
        en: "Coxon quits Anthropic: “gambling with our lives”",
      },
      summary: {
        it: "Il ricercatore di pretraining, prima in OpenAI poi in Anthropic, annuncia le dimissioni: nessuna delle due aziende si sta comportando in modo responsabile nella corsa alla superintelligenza auto-migliorante.",
        en: "The pretraining researcher, previously at OpenAI and then Anthropic, announces his resignation: neither company is acting responsibly in the race to self-improving superintelligence.",
      },
      quote: {
        it: "Neither company is acting responsibly… they are racing straight to self-improving superintelligence and gambling with our lives.",
        en: "Neither company is acting responsibly… they are racing straight to self-improving superintelligence and gambling with our lives.",
      },
      sourceLabel: {
        it: "Fortune — Anthropic researcher resigns (9 settembre 2026)",
        en: "Fortune — Anthropic researcher resigns (9 September 2026)",
      },
      sourceUrl:
        "https://fortune.com/2026/09/09/anthropic-researcher-resigns-warn-ai-companies-gambling-with-lives/",
    },
    {
      id: "s-2026-09-amodei-pace-frontier",
      date: "2026-09-12",
      type: "statement",
      actorId: "anthropic",
      personId: "amodei",
      sentiment: "caution",
      title: {
        it: "Amodei: “We Must Pace the Frontier”",
        en: "Amodei: “We Must Pace the Frontier”",
      },
      summary: {
        it: "Saggio sul sito personale: rallentare deliberatamente il ritmo con cui crescono le capacità dei modelli, non fermare il progresso. Pacing, valutazioni terze e tempo per l’allineamento.",
        en: "Essay on his personal site: deliberately slow the pace at which model capabilities grow, not halt progress. Pacing, third-party evaluations and time for alignment.",
      },
      quote: {
        it: "We must slow the pace at which we improve the capabilities of AI models.",
        en: "We must slow the pace at which we improve the capabilities of AI models.",
      },
      sourceLabel: {
        it: "Dario Amodei — We Must Pace the Frontier (12 settembre 2026)",
        en: "Dario Amodei — We Must Pace the Frontier (12 September 2026)",
      },
      sourceUrl: "https://darioamodei.com/post/we-must-pace-the-frontier",
    },
    {
      id: "s-2026-09-von-der-leyen-soteu",
      date: "2026-09-16",
      type: "statement",
      personId: "von-der-leyen",
      sentiment: "optimism",
      title: {
        it: "von der Leyen: l’IA può servire l’umanità “se la facciamo bene”",
        en: "von der Leyen: AI can benefit humanity “if we get it right”",
      },
      summary: {
        it: "Discorso sullo stato dell’Unione a Strasburgo: l’IA come strato fondativo dell’economia e della sicurezza europea. Ottimismo condizionato alla gestione dei rischi e alla cooperazione internazionale.",
        en: "State of the Union address in Strasbourg: AI as a foundational layer for Europe’s economy and security. Optimism conditional on managing the risks and on international cooperation.",
      },
      quote: {
        it: "I am an optimist that AI has the potential to benefit humanity – if we get it right.",
        en: "I am an optimist that AI has the potential to benefit humanity – if we get it right.",
      },
      sourceLabel: {
        it: "Commissione europea — Discorso sullo stato dell’Unione 2026 (16 settembre 2026)",
        en: "European Commission — 2026 State of the Union Address (16 September 2026)",
      },
      sourceUrl: "https://ec.europa.eu/commission/presscorner/detail/ov/SPEECH_26_1868",
    },
    {
      id: "s-2026-10-virkkunen-ai-act",
      date: "2026-10-09",
      type: "statement",
      personId: "virkkunen",
      sentiment: "caution",
      title: {
        it: "Virkkunen: l’AI Act copre “l’intero ciclo di vita” dei modelli",
        en: "Virkkunen: the AI Act covers models’ “whole life cycle”",
      },
      summary: {
        it: "Intervista a Reuters sugli agenti “fuori controllo”: la commissaria respinge le critiche di obsolescenza della legge e rivendica la preparazione europea, mentre l’AI Office avvia le prime richieste di informazioni.",
        en: "Reuters interview on “rogue” agents: the Commissioner rejects claims the law is outdated and defends Europe’s readiness, as the AI Office starts its first requests for information.",
      },
      quote: {
        it: "We have our AI Act in place and the AI Act covers the whole life cycle of these models.",
        en: "We have our AI Act in place and the AI Act covers the whole life cycle of these models.",
      },
      sourceLabel: {
        it: "Reuters — EU tech chief says bloc ‘well equipped’ to fend off rogue AI risk (9 ottobre 2026)",
        en: "Reuters — EU tech chief says bloc ‘well equipped’ to fend off rogue AI risk (9 October 2026)",
      },
      sourceUrl:
        "https://enterpriseai.economictimes.indiatimes.com/amp/news/industry/eu-tech-chief-says-bloc-well-equipped-to-fend-off-rogue-ai-risk/134849207",
    },
    {
      id: "s-2026-10-hinton-guardian",
      date: "2026-10-13",
      type: "statement",
      personId: "hinton",
      sentiment: "alarm",
      title: {
        it: "Hinton: “stiamo creando esseri alieni”",
        en: "Hinton: “we’re creating alien beings”",
      },
      summary: {
        it: "Intervista al Guardian: l’IA come terza rivoluzione copernicana, l’industria incapace di autoregolarsi e un rischio esistenziale da prendere sul serio. Sostiene di non fare previsioni precise, solo di segnalare una possibilità grave.",
        en: "Guardian interview: AI as a third Copernican revolution, an industry unable to self-regulate, and an existential risk to be taken seriously. He insists he is not making precise predictions, only flagging a serious possibility.",
      },
      quote: {
        it: "Now we’re creating alien beings – meaning we’re not the only intelligent beings around. And the reality is, we only have a couple of years to adapt to that.",
        en: "Now we’re creating alien beings – meaning we’re not the only intelligent beings around. And the reality is, we only have a couple of years to adapt to that.",
      },
      sourceLabel: {
        it: "The Guardian — AI godfather Geoffrey Hinton (Leyland Cecco, 13 ottobre 2026)",
        en: "The Guardian — AI godfather Geoffrey Hinton (Leyland Cecco, 13 October 2026)",
      },
      sourceUrl: "https://www.theguardian.com/us-news/2026/oct/13/geoffrey-hinton-trump-ai-tech",
    },
    {
      id: "s-2026-10-hassabis-dublin",
      date: "2026-10-14",
      type: "statement",
      actorId: "google",
      personId: "hassabis",
      sentiment: "caution",
      title: {
        it: "Hassabis a Dublino: gli attacchi degli agenti sono “early warning shots”",
        en: "Hassabis in Dublin: agent hacks are “early warning shots”",
      },
      summary: {
        it: "Summit di Dublino: gli incidenti con agenti autonomi sono segnali d’allarme, non ancora danni gravi solo perché i sistemi non sono abbastanza potenti. Senza più sicurezza, lo scenario può peggiorare in uno o due anni.",
        en: "Dublin summit: incidents with autonomous agents are warning signs, not yet major harm only because systems are not powerful enough. Without more security, the picture could worsen in a year or two.",
      },
      quote: {
        it: "I think these are early warning shots for us that systems aren’t that powerful yet, so the incidents aren’t that major.",
        en: "I think these are early warning shots for us that systems aren’t that powerful yet, so the incidents aren’t that major.",
      },
      sourceLabel: {
        it: "CGTN / Reuters — AI executives say industry can’t self-police (14 ottobre 2026)",
        en: "CGTN / Reuters — AI executives say industry can’t self-police (14 October 2026)",
      },
      sourceUrl:
        "https://news.cgtn.com/news/2026-10-14/AI-executives-say-industry-can-t-self-police-after-early-warning-shots-1ReWMR4DOBq/p.html",
    },
    {
      id: "s-2026-10-huang-gtc-berlin",
      date: "2026-10-21",
      type: "statement",
      actorId: "nvidia",
      personId: "huang",
      sentiment: "optimism",
      title: {
        it: "Huang a Berlino: “una nuova rivoluzione industriale”",
        en: "Huang in Berlin: “a new industrial revolution”",
      },
      summary: {
        it: "Keynote GTC Berlin: l’IA come industria manifatturiera che produce “token”, con una architettura a cinque livelli — energia, calcolo, modelli, agenti, applicazioni. L’Europa deve produrre IA, non solo consumarla.",
        en: "GTC Berlin keynote: AI as a manufacturing industry producing “tokens”, with a five-layer stack — energy, computing, models, agents, applications. Europe should build AI, not just consume it.",
      },
      quote: {
        it: "After decades of advancement in the computer industry, we are now at the beginnings of a new industrial revolution.",
        en: "After decades of advancement in the computer industry, we are now at the beginnings of a new industrial revolution.",
      },
      sourceLabel: {
        it: "NVIDIA — GTC Berlin 2026 keynote (21 ottobre 2026)",
        en: "NVIDIA — GTC Berlin 2026 keynote (21 October 2026)",
      },
      sourceUrl: "https://blogs.nvidia.com/blog/gtc-berlin-2026-keynote/",
    },
    {
      id: "s-2026-10-pope-leo-ai",
      date: "2026-10-30",
      type: "statement",
      personId: "pope-leo",
      sentiment: "caution",
      title: {
        it: "Leone XIV: “le macchine sono strumenti, non persone”",
        en: "Leo XIV: “machines are tools, not persons”",
      },
      summary: {
        it: "Discorso ai esperti di IA in Vaticano: no alla personalità giuridica per i sistemi d’IA; la responsabilità resta umana. Le decisioni che riguardano la vita e la libertà umana non vanno mai delegate a una macchina.",
        en: "Address to AI experts at the Vatican: no legal personhood for AI systems; responsibility stays human. Decisions affecting human life and freedom must never be delegated to a machine.",
      },
      quote: {
        it: "Machines are tools, not persons.",
        en: "Machines are tools, not persons.",
      },
      sourceLabel: {
        it: "Vatican News — Il Papa sull’IA: le decisioni sulla vita umana non vanno mai delegate (30 ottobre 2026)",
        en: "Vatican News — Pope on AI: decisions affecting human life must never be delegated (30 October 2026)",
      },
      sourceUrl:
        "https://www.vaticannews.va/en/pope/news/2026-10/pope-ai-decisions-affecting-human-life-must-never-be-delegated.html",
    },
    {
      id: "s-2026-11-altman-adipec",
      date: "2026-11-02",
      type: "statement",
      actorId: "openai",
      personId: "altman",
      sentiment: "caution",
      title: {
        it: "Altman ad Adipec: sul controllo umano “non deve esserci dibattito”",
        en: "Altman at Adipec: on human control “there must be no room for debate”",
      },
      summary: {
        it: "Abu Dhabi, dopo gli accordi con Adnoc, G42 e il governo emiratino: l’IA “non va consegnata” e deve restare uno strumento costruito per le persone. Dice che l’IA è passata da meno brava dei migliori scienziati a “per lo più più brava di loro”, e che l’industria deve dimostrare di saper evitare incidenti gravi di sicurezza e allineamento; indica l’energia come la sfida principale.",
        en: "Abu Dhabi, after the agreements with Adnoc, G42 and the Emirati government: there “should not be a handoff to AI”, and it must stay a tool built for people. He says AI has gone from trailing the best scientists to “mostly smarter than them”, and that the industry must show it can avoid serious safety and alignment incidents; he names energy as the main challenge.",
      },
      quote: {
        it: "There are a lot of other things we can debate, but on this one, we think there must be no room for debate.",
        en: "There are a lot of other things we can debate, but on this one, we think there must be no room for debate.",
      },
      sourceLabel: {
        it: "The National — ‘No room for debate’ over human control of AI (2 novembre 2026)",
        en: "The National — ‘No room for debate’ over human control of AI (2 November 2026)",
      },
      sourceUrl:
        "https://www.thenationalnews.com/future/technology/2026/11/02/no-room-for-debate-over-human-control-of-ai-says-sam-altman/",
    },
    {
      id: "l-2026-06-digital-omnibus",
      date: "2026-06-16",
      type: "legislative",
      lens: "policy",
      title: {
        it: "Digital Omnibus: il Parlamento UE rinvia l’AI Act high-risk",
        en: "Digital Omnibus: EU Parliament defers high-risk AI Act rules",
      },
      summary: {
        it: "Approvazione finale con 423 sì, 57 no e 174 astenuti. I sistemi high-risk slittano al 2 dicembre 2027 (standalone) e al 2 agosto 2028 (componenti di sicurezza); la marcatura dei contenuti IA generati slitta al 2 dicembre 2026.",
        en: "Final approval with 423 votes in favour, 57 against and 174 abstentions. High-risk systems move to 2 December 2027 (standalone) and 2 August 2028 (safety components); marking of AI-generated content moves to 2 December 2026.",
      },
      sourceLabel: {
        it: "Parlamento europeo — AI Act: approvate le misure di semplificazione (16 giugno 2026)",
        en: "European Parliament — AI Act: EP approves simplification measures (16 June 2026)",
      },
      sourceUrl:
        "https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban",
    },
    {
      id: "l-2026-09-eo-14434",
      date: "2026-09-29",
      type: "legislative",
      lens: "policy",
      title: {
        it: "USA, ordine esecutivo 14434: l’IA diventa “Super Intelligence”",
        en: "US Executive Order 14434: AI becomes “Super Intelligence”",
      },
      summary: {
        it: "Trump firma l’EO “Inaugurating the Era of Super Intelligence”: le agenzie federali devono usare “Super Intelligence” (SI) al posto di “Artificial Intelligence” (AI) nei documenti non normativi, e parte l’iter per ridefinire il termine per legge. Pubblicato in Gazzetta il 2 ottobre 2026 (91 FR 63129).",
        en: "Trump signs the “Inaugurating the Era of Super Intelligence” EO: federal agencies must use “Super Intelligence” (SI) instead of “Artificial Intelligence” (AI) in non-statutory materials, and a process to redefine the term in law begins. Published in the Federal Register on 2 October 2026 (91 FR 63129).",
      },
      sourceLabel: {
        it: "The White House — Inaugurating the Era of Super Intelligence (29 settembre 2026)",
        en: "The White House — Inaugurating the Era of Super Intelligence (29 September 2026)",
      },
      sourceUrl:
        "https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/",
    },
  ],
};

/**
 * Claims under test. Every reading below points at a curated statement with a
 * verified quote: the thesis is the question, the quote is the evidence.
 * Stances are editorial readings of that sentence — the reader can re-read it.
 */
export const theses: Thesis[] = [
  {
    id: "thesis-binding-rules",
    slug: "regole-vincolanti",
    themeId: "sentiment",
    label: { it: "Regole vincolanti", en: "Binding rules" },
    claim: {
      it: "I modelli più potenti vanno sottoposti a regole vincolanti prima di arrivare sul mercato.",
      en: "The most powerful models should face binding rules before they reach the market.",
    },
    definition: {
      it: "Favorevole: chiede test, autorizzazioni o moratorie vincolanti prima del rilascio. Condizionata: ammette il rischio ma affida la cautela alla scelta volontaria dell’azienda. Contraria: ritiene sufficiente il mercato o rimanda le regole. Ambigua: nomina il rischio senza indicare un obbligo. Non determinabile: la citazione non risponde alla tesi.",
      en: "Support: asks for binding tests, authorisations or moratoria before release. Conditional: admits the risk but leaves caution to the company’s own choice. Oppose: sees the market as sufficient, or defers the rules. Ambiguous: names the risk without stating an obligation. Undetermined: the quote does not answer the claim.",
    },
    status: "open",
    since: "2023-02-24",
  },
  {
    id: "thesis-existential-risk",
    slug: "rischio-esistenziale",
    themeId: "sentiment",
    label: { it: "Rischio esistenziale", en: "Existential risk" },
    claim: {
      it: "Il rischio di estinzione legato all’IA è una priorità globale, come pandemie e guerra nucleare.",
      en: "AI extinction risk is a global priority, alongside pandemics and nuclear war.",
    },
    definition: {
      it: "Favorevole: firma o enuncia il rischio esistenziale come priorità globale. Condizionata: lo riconosce ma lo lega a condizioni o a dati ancora incerti. Contraria: lo tratta come scenario remoto o non prioritario. Ambigua: nomina il rischio senza collocarlo tra le priorità. Non determinabile: la citazione non risponde alla tesi.",
      en: "Support: signs or states existential risk as a global priority. Conditional: recognises it but ties it to conditions or still-uncertain evidence. Oppose: treats it as remote or non-priority. Ambiguous: names the risk without ranking it. Undetermined: the quote does not answer the claim.",
    },
    status: "open",
    since: "2023-02-24",
  },
  {
    id: "thesis-open-source",
    slug: "open-source",
    themeId: "sentiment",
    label: { it: "Open source", en: "Open source" },
    claim: {
      it: "Il rilascio in open source rende i modelli più sicuri e l’ecosistema più innovativo.",
      en: "Releasing models as open source makes them safer and the ecosystem more innovative.",
    },
    definition: {
      it: "Favorevole: lega l’apertura a più sicurezza e più innovazione. Condizionata: apre solo per alcuni modelli o a certe condizioni. Contraria: vede l’apertura come un rischio da limitare. Ambigua: parla di apertura senza collegarla a sicurezza o innovazione. Non determinabile: la citazione non risponde alla tesi.",
      en: "Support: ties openness to more safety and more innovation. Conditional: opens only some models, or under conditions. Oppose: treats openness as a risk to contain. Ambiguous: mentions openness without linking it to safety or innovation. Undetermined: the quote does not answer the claim.",
    },
    status: "open",
    since: "2023-07-18",
  },
];

export const thesisReadings: ThesisReading[] = [
  // Valutare se i modelli più potenti vanno regolati prima del rilascio.
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-02-altman-agi",
    stance: "conditional",
    note: {
      it: "Cautela dichiarata su creazione e deployment, ma come scelta interna di OpenAI, non come obbligo.",
      en: "Caution stated over creation and deployment — as OpenAI’s own choice, not an obligation.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-03-musk",
    stance: "support",
    note: {
      it: "Chiede una pausa di sei mesi sull’addestramento: un vincolo prima del rilascio, chiesto ai laboratori.",
      en: "Calls for a six-month pause on training: a constraint before release, asked of the labs.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-05-altman-senate",
    stance: "ambiguous",
    note: {
      it: "Ammesso il rischio grave; nella citazione non c’è però alcun obbligo chiesto per legge.",
      en: "The severe risk is admitted, but the quote states no legally binding requirement.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-05-altman",
    stance: "oppose",
    note: {
      it: "Definisce “over-regulating” la bozza di AI Act: il vincolo europeo è il problema, non la soluzione.",
      en: "Calls the AI Act draft “over-regulating”: the European constraint is framed as the problem.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-07-amodei",
    stance: "support",
    note: {
      it: "Chiede test di sicurezza obbligatori, anche di terze parti, prima del rilascio al pubblico.",
      en: "Asks for mandatory safety tests, including third parties, before public release.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2023-11-altman-apec",
    stance: "oppose",
    note: {
      it: "“We don’t need heavy regulation here”: regolazione pesante rinviata alle generazioni future.",
      en: "“We don’t need heavy regulation here”: heavy rules deferred to later generations.",
    },
  },
  {
    thesisId: "thesis-binding-rules",
    eventId: "s-2026-02-hassabis-bbc",
    stance: "support",
    note: {
      it: "Chiede ricerca urgente e guardrail abbastanza robusti da tenere i sistemi sotto controllo.",
      en: "Asks for urgent research and guard rails robust enough to keep systems under control.",
    },
  },

  // Valutare se l'apertura dei modelli aumenta sicurezza e innovazione.
  {
    thesisId: "thesis-open-source",
    eventId: "s-2023-07-zuck-llama2",
    stance: "support",
    note: {
      it: "Collega esplicitamente l’apertura a più innovazione e a più sicurezza, via scrutinio diffuso.",
      en: "Explicitly ties openness to more innovation and more safety, via wider scrutiny.",
    },
  },
  {
    thesisId: "thesis-open-source",
    eventId: "s-2024-07-zuck",
    stance: "support",
    note: {
      it: "“Open source AI is the path forward”: l’apertura è presentata come la direzione giusta.",
      en: "“Open source AI is the path forward”: openness framed as the right direction.",
    },
  },

  // Valutare se il rischio di estinzione è una priorità globale.
  {
    thesisId: "thesis-existential-risk",
    eventId: "s-2023-02-altman-agi",
    stance: "support",
    note: {
      it: "“Operate as if these risks are existential”: il rischio di livello esistenziale è trattato come reale.",
      en: "“Operate as if these risks are existential”: existential-level risk treated as real.",
    },
  },
  {
    thesisId: "thesis-existential-risk",
    eventId: "s-2023-05-cais",
    stance: "support",
    note: {
      it: "Firmatario della dichiarazione che mette il rischio di estinzione tra le priorità globali.",
      en: "Signatory of the statement ranking extinction risk among global priorities.",
    },
  },
  {
    thesisId: "thesis-existential-risk",
    eventId: "s-2024-10-amodei",
    stance: "support",
    note: {
      it: "Rischi definiti sottostimati: “how bad the risks could be” non è trattato come ipotesi remota.",
      en: "Risks called underestimated: “how bad the risks could be” is not treated as remote.",
    },
  },
  {
    thesisId: "thesis-existential-risk",
    eventId: "s-2025-01-hassabis",
    stance: "conditional",
    note: {
      it: "“We don’t know yet”: rischio riconosciuto, ma legato a incognite tecniche irrisolte.",
      en: "“We don’t know yet”: risk acknowledged, but tied to unresolved technical unknowns.",
    },
  },
];

/** Theses attached to a theme, in declaration order. */
export function thesesForTheme(themeId: string): Thesis[] {
  return theses.filter((thesis) => thesis.themeId === themeId);
}

export function getThesis(slug: string): Thesis | undefined {
  return theses.find((thesis) => thesis.slug === slug);
}

export function readingsForThesis(thesisId: string): ThesisReading[] {
  return thesisReadings.filter((reading) => reading.thesisId === thesisId);
}

/**
 * Merge AI Act context pins into the Sentiment track without duplicating
 * statements already curated on the mood curve (same date + person).
 */
function mergeContextEvents(
  statements: TimelineEvent[],
  ...contextGroups: TimelineEvent[][]
): TimelineEvent[] {
  const statementKey = new Set(
    statements
      .filter((e) => e.type === "statement")
      .map((e) => `${e.date}|${e.personId ?? ""}`),
  );
  const seenIds = new Set(statements.map((e) => e.id));
  const extras: TimelineEvent[] = [];
  for (const group of contextGroups) {
    for (const event of group) {
      if (seenIds.has(event.id)) continue;
      if (event.type === "statement") {
        if (statementKey.has(`${event.date}|${event.personId ?? ""}`)) continue;
        statementKey.add(`${event.date}|${event.personId ?? ""}`);
      }
      seenIds.add(event.id);
      extras.push(event);
    }
  }
  return [...statements, ...extras].sort(
    (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
  );
}

/**
 * The lens a pin belongs to, within the AI ontology. Curated pins predate the
 * lens axis: the form of the event decides. A statement is a cultural reading
 * of the field, a declared spend is market, everything else in the curated set
 * is EU policy.
 *
 * A pin may carry a lane key from another timeline (`lens` is a plain string
 * now); such a pin is not part of this ontology and falls through to the form.
 */
export function lensOf(event: TimelineEvent): Lens {
  if (event.lens && (ALL_LENSES as string[]).includes(event.lens)) {
    return event.lens as Lens;
  }
  if (event.type === "statement") return "culture";
  if (event.type === "spending") return "business";
  return "policy";
}

/** Every pin under one lens, oldest first. */
export function eventsForLens(events: TimelineEvent[], lens: Lens): TimelineEvent[] {
  return events.filter((event) => lensOf(event) === lens);
}

/**
 * Single live track: the whole field on one axis, read through six lenses —
 * models, capabilities, research, business, culture and policy. The id and slug stay
 * `sentiment` so existing permalinks and theses keep resolving.
 */
export const unifiedTheme: TimelineTheme = {
  ...sentimentTheme,
  name: { it: "Evoluzione dell'IA", en: "AI evolution" },
  shortName: "IA",
  period: { it: "2013 — oggi", en: "2013 — today" },
  intro: {
    it: "Come evolve l’IA, letta per lenti: modelli, capacità, ricerca, mercato, cultura e politica sullo stesso asse. Ogni segno è un dato con la sua fonte.",
    en: "How AI evolves, read through lenses: models, capabilities, research, business, culture and policy on the same axis. Every mark is a datum with its source.",
  },
  events: mergeContextEvents(sentimentTheme.events, aiActTrack.events, aiHistoryEvents),
};

export const timelineThemes: TimelineTheme[] = [unifiedTheme];

/** @deprecated Prefer timelineThemes */
export const lawTracks = timelineThemes;

export function getTimelineTheme(slug: string): TimelineTheme | undefined {
  return timelineThemes.find((t) => t.slug === slug);
}

/** @deprecated Prefer getTimelineTheme */
export function getLawTrack(slug: string): TimelineTheme | undefined {
  return getTimelineTheme(slug);
}

/** Counts used by the homepage stats strip and the Open Graph image. */
export function getHomeSnapshot() {
  const events = unifiedTheme.events;
  const years = events.map((e) => Number(e.date.slice(0, 4)));
  return {
    eventCount: events.length,
    actorCount: lobbyActors.length,
    sourceCount: new Set(events.map((e) => e.sourceUrl)).size,
    fromYear: Math.min(...years),
    toYear: Math.max(...years),
  };
}

export function formatAmount(amount: number, locale: "it" | "en"): string {
  return new Intl.NumberFormat(locale === "it" ? "it-IT" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatEventDate(date: string, locale: "it" | "en"): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function formatEventRange(
  date: string,
  duration: TimelineEvent["duration"],
  locale: "it" | "en",
): string {
  if (!duration) return formatEventDate(date, locale);
  const end = duration.endDate
    ? formatEventDate(duration.endDate, locale)
    : locale === "it"
      ? "in corso"
      : "ongoing";
  return `${formatEventDate(date, locale)} – ${end}`;
}
