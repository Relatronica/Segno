import type { TimelineSpec } from '@/lib/trasparenza/spec';

/**
 * Global timeline of work and automation. Cross-border technology and sector
 * changes share a frame with jurisdiction-specific rules and negotiations.
 */
export const workAutomationSpec: TimelineSpec = {
  track: {
    id: 'work-automation',
    slug: 'work-automation',
    name: { it: 'Lavoro e automazione', en: 'Work & Automation' },
    shortName: 'Lavoro',
    period: { it: '1760 — oggi', en: '1760 — today' },
    intro: {
      it: 'Tecnologie, trasformazioni di settori, regole, scelte aziendali e discorso pubblico sul lavoro. I periodi descrivono intervalli documentati; le norme indicano sempre la giurisdizione.',
      en: 'Technologies, sector transformations, rules, company decisions and public discourse about work. Periods describe sourced intervals; regulation always names its jurisdiction.',
    },
    disclaimer: {
      it: 'Una sequenza temporale non dimostra che l’automazione abbia causato una variazione occupazionale. Le fasi di ricerca, adozione e maturità sono voci editoriali distinte, da sostenere con fonti; leggi e contratti sono circoscritti alla giurisdizione indicata.',
      en: 'Chronology does not establish that automation caused an employment change. Research, adoption and maturity phases are distinct editorial records that need sources; laws and agreements are limited to the stated jurisdiction.',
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
        it: 'Fasi documentate di ricerca, adozione e maturità di tecnologie che cambiano l’organizzazione del lavoro.',
        en: 'Sourced research, adoption and maturity phases of technologies that change how work is organised.',
      },
      color: '#3b6fe0',
    },
    {
      key: 'sectors',
      label: { it: 'Settori e mestieri', en: 'Sectors & occupations' },
      blurb: {
        it: 'Trasformazioni osservabili in comparti e professioni, senza attribuire causalità per sola coincidenza temporale.',
        en: 'Observable transformations in sectors and occupations, without inferring causation from timing alone.',
      },
      color: '#0f9d8f',
    },
    {
      key: 'rules',
      label: { it: 'Regolazione e contrattazione', en: 'Regulation & bargaining' },
      blurb: {
        it: 'Leggi, contratti collettivi, accordi e scioperi; ogni regola riporta il proprio ambito geografico.',
        en: 'Laws, collective agreements, bargaining and strikes; every rule names its geographic scope.',
      },
      color: '#b3382c',
    },
    {
      key: 'companies',
      label: { it: 'Annunci aziendali', en: 'Company announcements' },
      blurb: {
        it: 'Piani di esuberi, ristrutturazioni e introduzione di sistemi automatici, come fatti puntuali.',
        en: 'Layoff plans, restructuring and deployment of automated systems, recorded as point events.',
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
