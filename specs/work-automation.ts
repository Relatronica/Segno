import type { TimelineSpec } from '@/lib/trasparenza/spec';

/**
 * La quarta timeline: lavoro e automazione negli Stati Uniti (2015 — oggi).
 *
 * Stesso motore delle altre tracce: cinque corsie senza curva di tono
 * (`showSentiment: false`), ordinate dall'infrastruttura tecnica (robotica
 * fisica, AI applicata al lavoro) agli impatti empirici sui settori,
 * all'adozione aziendale, fino alle regole e ai contratti sindacali negli USA.
 */
export const workAutomationSpec: TimelineSpec = {
  track: {
    id: 'work-automation',
    slug: 'work-automation',
    name: { it: 'Lavoro e automazione', en: 'Work & Automation' },
    shortName: 'Lavoro',
    period: { it: '2015 — oggi', en: '2015 — today' },
    intro: {
      it: 'Robotica, AI applicata al lavoro, impatti empirici sui settori, adozione aziendale e regole sindacali o statali negli Stati Uniti dal 2015 a oggi. Ogni segno è un fatto con la sua fonte.',
      en: 'Robotics, workplace AI, empirical sector impacts, corporate deployment and U.S. labour rules or collective agreements from 2015 to today. Every mark is a fact with its source.',
    },
    disclaimer: {
      it: 'Focus su dati, aziende e norme degli Stati Uniti. La successione temporale non dimostra causalità tra tecnologia e occupazione: ogni stima è attribuita allo studio o ente che la pubblica, e le regole distinguono linee guida, leggi statali e accordi sindacali.',
      en: 'Focused on U.S. data, firms and rules. Chronology does not prove causation between technology and employment: every estimate is attributed to the study or agency publishing it, and rules distinguish guidance, state statutes and union agreements.',
    },
    filterTypes: ['milestone', 'legislative', 'spending', 'meeting', 'statement'],
    peopleIds: [],
    showSentiment: false,
  },

  /** Ordine di lettura, dall'alto in basso: dalla macchina e software alle regole. */
  lenses: [
    {
      key: 'robotica',
      label: { it: 'Robotica e automazione fisica', en: 'Robotics & physical automation' },
      blurb: {
        it: 'Robot mobili e umanoidi di magazzino o fabbrica, veicoli a guida autonoma e sistemi fisici operativi negli Stati Uniti.',
        en: 'Warehouse and factory mobile or humanoid robots, autonomous vehicles and physical automation systems deployed in the U.S.',
      },
      color: '#3b6fe0',
    },
    {
      key: 'ai_lavoro',
      label: { it: 'AI e software sul lavoro', en: 'Workplace AI & software' },
      blurb: {
        it: 'Strumenti AI entrati direttamente nei flussi lavorativi: coding, lavoro d’ufficio, supporto clienti e misurazione delle mansioni.',
        en: 'AI tools entering daily work workflows: coding, office productivity, customer support and task-level measurement.',
      },
      color: '#7c5cff',
    },
    {
      key: 'settori',
      label: { it: 'Impatti sui settori (USA)', en: 'U.S. sector impacts' },
      blurb: {
        it: 'Rilevazioni statistiche federali (Census, BLS) e studi empirici (NBER, Stanford) su adozione, produttività, salari e occupazione.',
        en: 'Federal statistical releases (Census, BLS) and empirical studies (NBER, Stanford) on adoption, productivity, wages and jobs.',
      },
      color: '#0f9d8f',
    },
    {
      key: 'aziende',
      label: { it: 'Aziende e adozione', en: 'Companies & deployment' },
      blurb: {
        it: 'Dispiegamenti su scala in logistica, retail e manifattura negli Stati Uniti: flotte robotiche, accordi industriali e modelli operativi.',
        en: 'Large-scale rollouts across U.S. logistics, retail and manufacturing: robot fleets, industrial partnerships and operating models.',
      },
      color: '#d97706',
    },
    {
      key: 'regole',
      label: { it: 'Regole e sindacati (USA)', en: 'U.S. rules & bargaining' },
      blurb: {
        it: 'Contratti collettivi su AI e automazione, leggi statali o municipali su assunzioni e quote, e atti o linee guida federali.',
        en: 'Collective agreements on AI and automation, state or city laws on hiring and quotas, and federal orders or agency guidance.',
      },
      color: '#b3382c',
    },
  ],

  eventTypes: ['milestone', 'legislative', 'spending', 'meeting', 'statement'].map((key) => ({
    key,
  })),

  sentimentTags: [],

  actors: [
    { id: 'amazon', name: 'Amazon', shortName: 'Amazon', color: '#ff9900' },
    { id: 'walmart', name: 'Walmart', shortName: 'Walmart', color: '#0071ce' },
    { id: 'waymo', name: 'Waymo', shortName: 'Waymo', color: '#00a86b' },
    { id: 'bostondynamics', name: 'Boston Dynamics', shortName: 'Boston Dyn.', color: '#0284c7' },
    { id: 'figure', name: 'Figure AI', shortName: 'Figure', color: '#111827' },
    { id: 'github', name: 'GitHub', shortName: 'GitHub', color: '#24292f' },
    { id: 'openai', name: 'OpenAI', shortName: 'OpenAI', color: '#10a37f' },
    { id: 'microsoft', name: 'Microsoft', shortName: 'Microsoft', color: '#00a4ef' },
    { id: 'anthropic', name: 'Anthropic', shortName: 'Anthropic', color: '#d97757' },
    { id: 'nber', name: 'National Bureau of Economic Research', shortName: 'NBER', color: '#1e3a8a' },
    { id: 'census', name: 'U.S. Census Bureau', shortName: 'Census', color: '#0f766e' },
    { id: 'stanford', name: 'Stanford Digital Economy Lab', shortName: 'Stanford', color: '#8c1515' },
    { id: 'whitehouse', name: 'Casa Bianca', shortName: 'Casa Bianca', color: '#1f2937' },
    { id: 'nist', name: 'NIST', shortName: 'NIST', color: '#334155' },
    { id: 'nlrb', name: 'National Labor Relations Board', shortName: 'NLRB', color: '#475569' },
    { id: 'eeoc', name: 'EEOC', shortName: 'EEOC', color: '#7c2d12' },
    { id: 'california', name: 'Stato della California', shortName: 'California', color: '#b45309' },
    { id: 'nyc', name: 'City of New York', shortName: 'NYC', color: '#1d4ed8' },
    { id: 'colorado', name: 'Stato del Colorado', shortName: 'Colorado', color: '#991b1b' },
    { id: 'wga', name: 'Writers Guild of America', shortName: 'WGA', color: '#6d28d9' },
    { id: 'ila', name: 'International Longshoremen’s Association', shortName: 'ILA', color: '#be123c' },
  ],

  people: [],

  theses: [],

  bands: [{ kind: 'volume' }],

  /** Le corsie tecnologiche e aziendali mostrano il marchio del soggetto coinvolto. */
  lensMarks: ['robotica', 'ai_lavoro', 'aziende'],

  lensGlyphs: {},

  lensFallback: {
    byEventType: {
      legislative: 'regole',
      meeting: 'regole',
      spending: 'aziende',
      statement: 'regole',
    },
    default: 'robotica',
  },
};
