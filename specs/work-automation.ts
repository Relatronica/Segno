import type { TimelineSpec } from '@/lib/trasparenza/spec';

/**
 * Global technology milestones, paired with work impacts and responses focused
 * primarily on the United States.
 */
export const workAutomationSpec: TimelineSpec = {
  track: {
    id: 'work-automation',
    slug: 'work-automation',
    name: { it: 'Lavoro e automazione', en: 'Work & Automation' },
    shortName: 'Lavoro',
    period: { it: '1769 — oggi', en: '1769 — today' },
    intro: {
      it: 'Una mappa delle grandi tecnologie globali e, su un binario distinto, delle loro interazioni con il lavoro: impatti osservati soprattutto negli Stati Uniti, annunci aziendali, regole e contrattazione. Ogni data indica il fatto documentato, non l’inizio universale di una tecnologia.',
      en: 'A map of major global technologies and, on a separate track, their interactions with work: impacts observed primarily in the United States, company announcements, rules and bargaining. Each date marks a documented event, not the universal beginning of a technology.',
    },
    disclaimer: {
      it: 'La successione temporale non dimostra che una tecnologia abbia causato una variazione occupazionale. Invenzione, brevetto, presentazione, adozione e impatto sono fatti distinti; ogni conclusione causale deve essere attribuita allo studio che la sostiene. Le regole riportano la propria giurisdizione e il proprio stato.',
      en: 'Chronology alone does not establish that a technology caused an employment change. Invention, patent, launch, adoption and impact are distinct facts; causal conclusions must be attributed to the study supporting them. Rules name their jurisdiction and status.',
    },
    filterTypes: ['milestone', 'legislative', 'meeting', 'spending', 'statement'],
    peopleIds: [],
    showSentiment: true,
  },
  lenses: [
    {
      key: 'technologies',
      label: { it: 'Tecnologie', en: 'Technologies' },
      blurb: {
        it: 'Tappe globali documentate in meccanizzazione, agricoltura, materiali, energia, trasporti, medicina, produzione, commercio, comunicazioni e informatica, fino a cloud e intelligenza artificiale. La corsia distingue brevetti, dimostrazioni, scoperte, pubblicazioni e lanci.',
        en: 'Sourced global milestones in mechanisation, agriculture, materials, energy, transport, medicine, manufacturing, commerce, communications and computing through cloud and artificial intelligence. This lane distinguishes patents, demonstrations, discoveries, publications and launches.',
      },
      color: '#3b6fe0',
    },
    {
      key: 'sectors',
      label: { it: 'Impatto sul lavoro', en: 'Work impacts' },
      blurb: {
        it: 'Dati e studi su occupazione, salari, mansioni e settori, con priorità agli Stati Uniti. Una correlazione o una serie storica non prova da sola un effetto causale della tecnologia.',
        en: 'Data and studies on employment, wages, tasks and sectors, prioritising the United States. A correlation or time series alone does not prove a causal technology effect.',
      },
      color: '#0f9d8f',
    },
    {
      key: 'rules',
      label: { it: 'Regolazione e contrattazione', en: 'Regulation & bargaining' },
      blurb: {
        it: 'Leggi, standard, contratti collettivi e azione sindacale, soprattutto negli Stati Uniti. Distingue norme vincolanti, proposte e linee guida.',
        en: 'Laws, standards, collective agreements and labour action, primarily in the United States. Distinguishes binding rules, proposals and guidance.',
      },
      color: '#b3382c',
    },
    {
      key: 'companies',
      label: { it: 'Annunci e scelte aziendali', en: 'Company announcements & decisions' },
      blurb: {
        it: 'Acquisizioni, investimenti, piani di assunzione o riduzione del personale e introduzione di sistemi, registrati come dichiarazioni dell’azienda. Non dimostrano da soli un impatto realizzato.',
        en: 'Acquisitions, investments, hiring or workforce-reduction plans and system deployments, recorded as company statements. They do not by themselves prove realised impact.',
      },
      color: '#7c3aed',
    },
    {
      key: 'discourse',
      label: { it: 'Discorso pubblico', en: 'Public discourse' },
      blurb: {
        it: 'Dichiarazioni verificabili di imprese, sindacati, lavoratori e istituzioni; il sentiment è una lettura editoriale della citazione.',
        en: 'Verifiable statements by companies, unions, workers and institutions; sentiment is an editorial reading of the quote.',
      },
      color: '#c2703a',
    },
  ],
  eventTypes: ['milestone', 'legislative', 'meeting', 'spending', 'statement'].map((key) => ({
    key,
  })),
  sentimentTags: [
    { key: 'alarm' },
    { key: 'caution' },
    { key: 'optimism' },
    { key: 'deregulation' },
    { key: 'open_source' },
  ],
  actors: [],
  people: [],
  theses: [],
  bands: [{ kind: 'volume' }],
  lensMarks: [],
  lensGlyphs: {},
  lensFallback: {
    byEventType: {
      legislative: 'rules',
      meeting: 'rules',
      statement: 'discourse',
      spending: 'companies',
    },
    default: 'technologies',
  },
};
