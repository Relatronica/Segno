import type { TimelineSpec } from '@/lib/trasparenza/spec';

/**
 * La quinta timeline: guerre e tecnologia.
 *
 * Stesso motore di `ai`, `cybersecurity`, `datacenter` e `work-automation`.
 * Le corsie leggono l'uso bellico e industriale della tecnologia per dimensioni:
 * sistemi, impiego nei teatri, infrastrutture, aziende e contratti, filiere ed
 * export, regole e governance.
 *
 * Nessuna banda di tono: su un conflitto si registrano atti, contratti,
 * rapporti ufficiali e attribuzioni dichiarate, non un "umore".
 */
export const warTechSpec: TimelineSpec = {
  track: {
    id: 'war-tech',
    slug: 'war-tech',
    name: { it: 'Guerre e tecnologia', en: 'War & technology' },
    shortName: 'Guerre & Tech',
    period: { it: '2023 — oggi', en: '2023 — today' },
    intro: {
      it: 'Droni, intelligenza artificiale, reti satellitari, industria defense-tech e controlli sulle filiere nei conflitti contemporanei. Ogni segno è un fatto con fonte verificabile e attribuzione esplicita.',
      en: 'Drones, artificial intelligence, satellite networks, the defence-tech industry and supply-chain controls in contemporary conflicts. Every mark is a fact with a verifiable source and explicit attribution.',
    },
    disclaimer: {
      it: 'Solo fatti con fonte primaria, istituzionale o analisi documentata (ministeri della difesa, ONU, UE, comunicati aziendali, istituti di ricerca). Ogni accusa o impiego operativo è attribuito al soggetto o rapporto che lo dichiara. La vicinanza temporale non dimostra causalità.',
      en: 'Only facts backed by primary, institutional or documented sources (defence ministries, UN, EU, company releases, research institutes). Every operational claim or allegation is attributed to the body or report making it. Temporal proximity does not prove causation.',
    },
    filterTypes: ['milestone', 'legislative', 'sanction', 'spending', 'meeting', 'statement'],
    peopleIds: [],
    showSentiment: false,
  },

  /** Ordine di lettura, dall'alto in basso: dal sistema tecnico alle regole. */
  lenses: [
    {
      key: 'sistemi',
      label: { it: 'Sistemi e tecnologie', en: 'Systems & tech' },
      blurb: {
        it: 'Piattaforme autonome, droni, AI per intelligence e targeting, programmi pubblici di sviluppo tecnologico militare.',
        en: 'Autonomous platforms, drones, AI for intelligence and targeting, and public military technology programmes.',
      },
      color: '#3b6fe0',
    },
    {
      key: 'impiego',
      label: { it: 'Impiego nei teatri', en: 'Field deployment' },
      blurb: {
        it: 'Svolte operative documentate, usi sul campo e verifiche o contestazioni ufficiali su AI, droni e dispositivi nei conflitti.',
        en: 'Documented operational turning points, battlefield deployments and official assessments or challenges on AI, drones and devices.',
      },
      color: '#b3382c',
    },
    {
      key: 'infrastrutture',
      label: { it: 'Infrastrutture e reti', en: 'Infrastructure & networks' },
      blurb: {
        it: 'Connettività satellitare in zona di guerra, blackout delle telecomunicazioni, reti energetiche e resilienza civile.',
        en: 'Satellite connectivity in war zones, telecoms blackouts, power grids and civilian network resilience.',
      },
      color: '#0f9d8f',
    },
    {
      key: 'aziende',
      label: { it: 'Aziende e contratti', en: 'Companies & contracts' },
      blurb: {
        it: 'Contratti della difesa, round di startup defense-tech e cambi di policy delle Big Tech sull’uso militare dei modelli.',
        en: 'Defence contracts, defense-tech startup rounds and Big Tech policy shifts on military use of models.',
      },
      color: '#7c3aed',
    },
    {
      key: 'filiere',
      label: { it: 'Filiere, sanzioni ed export', en: 'Supply chains & export' },
      blurb: {
        it: 'Controlli sui componenti dual-use, liste condivise sui semiconduttori, strumenti di appalto e finanziamento industriale.',
        en: 'Controls on dual-use components, shared semiconductor lists, joint procurement and industrial financing instruments.',
      },
      color: '#d97706',
    },
    {
      key: 'regole',
      label: { it: 'Regole e governance', en: 'Rules & governance' },
      blurb: {
        it: 'Direttive sull’autonomia nei sistemi d’arma, risoluzioni ONU sulle armi autonome letali (LAWS) e vertici internazionali.',
        en: 'Directives on autonomy in weapon systems, UN resolutions on lethal autonomous weapons (LAWS) and international summits.',
      },
      color: '#0284c7',
    },
  ],

  eventTypes: ['milestone', 'legislative', 'sanction', 'meeting', 'spending', 'statement'].map(
    (key) => ({ key }),
  ),

  /** Nessuna curva di tono: sui conflitti si leggono atti, contratti e rapporti. */
  sentimentTags: [],

  actors: [
    { id: 'dod', name: 'US Department of Defense', shortName: 'DoD', color: '#1e3a8a' },
    { id: 'eu', name: 'Unione europea', shortName: 'UE', color: '#3b6fe0' },
    { id: 'un', name: 'Nazioni Unite', shortName: 'ONU', color: '#009edb' },
    { id: 'bis', name: 'US Bureau of Industry and Security', shortName: 'BIS', color: '#475569' },
    { id: 'brave1', name: 'Brave1 (Ucraina)', shortName: 'Brave1', color: '#0284c7' },
    { id: 'sbu', name: 'Servizio di sicurezza dell’Ucraina', shortName: 'SBU', color: '#334155' },
    { id: 'reaim', name: 'REAIM Summit', shortName: 'REAIM', color: '#0e7490' },
    { id: 'openai', name: 'OpenAI', shortName: 'OpenAI', color: '#10a37f' },
    { id: 'anthropic', name: 'Anthropic', shortName: 'Anthropic', color: '#d97757' },
    { id: 'google', name: 'Google', shortName: 'Google', color: '#4285f4' },
    { id: 'meta', name: 'Meta', shortName: 'Meta', color: '#0668e1' },
    { id: 'palantir', name: 'Palantir Technologies', shortName: 'Palantir', color: '#111827' },
    { id: 'anduril', name: 'Anduril Industries', shortName: 'Anduril', color: '#dc2626' },
    { id: 'helsing', name: 'Helsing', shortName: 'Helsing', color: '#6d28d9' },
    { id: 'spacex', name: 'SpaceX / Starlink', shortName: 'Starlink', color: '#0f172a' },
  ],

  people: [],

  theses: [],

  bands: [{ kind: 'volume' }],

  /** Nelle corsie di sistemi, infrastrutture e aziende conta il soggetto o l'ente. */
  lensMarks: ['sistemi', 'infrastrutture', 'aziende'],

  /** La corsia degli impieghi operativi porta il segno di allerta senza graduare gravità. */
  lensGlyphs: { impiego: 'danger' },

  lensFallback: {
    byEventType: {
      legislative: 'regole',
      meeting: 'regole',
      sanction: 'filiere',
      spending: 'aziende',
      statement: 'impiego',
    },
    default: 'sistemi',
  },
};

