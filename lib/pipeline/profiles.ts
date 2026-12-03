import type { EventType } from '@/lib/data/trasparenza';
import type { DiscoverFeed } from './feeds';
import {
  CYBERSECURITY_SLUG,
  DATACENTER_SLUG,
  TIMELINE_SLUG,
  WORK_AUTOMATION_SLUG,
} from '@/lib/db/timeline';

export type DiscoveryLaneRule = {
  lens: string;
  type: EventType;
  re: RegExp;
};

export type DiscoveryProfile = {
  slug: string;
  feeds: DiscoverFeed[];
  laneRules: DiscoveryLaneRule[];
  topicWords: RegExp;
  allowedHosts: string[];
};

function googleNews(
  query: string,
  label: string,
  lens: string,
  type: EventType,
  id: string,
  locale: 'it' | 'en' = 'en',
): DiscoverFeed {
  return {
    id,
    label,
    url: locale === 'it'
      ? `https://news.google.com/rss/search?q=${encodeURIComponent(`${query} when:7d`)}&hl=it&gl=IT&ceid=IT:it`
      : `https://news.google.com/rss/search?q=${encodeURIComponent(`${query} when:7d`)}&hl=en-US&gl=US&ceid=US:en`,
    lens: lens as DiscoverFeed['lens'],
    type,
    group: 'policy',
    requiresPerson: false,
  };
}

const aiProfile: DiscoveryProfile = {
  slug: TIMELINE_SLUG,
  feeds: [],
  laneRules: [],
  topicWords: /(?:)/,
  allowedHosts: [],
};

export const DISCOVERY_PROFILES: Record<string, DiscoveryProfile> = {
  [TIMELINE_SLUG]: aiProfile,
  [CYBERSECURITY_SLUG]: {
    slug: CYBERSECURITY_SLUG,
    feeds: [
      googleNews('(CISA OR CERT OR CVE OR vulnerability) (breach OR ransomware OR vulnerability OR patch OR exploited)', 'CISA / CERT / CVE', 'difese', 'milestone', 'cyber-vulnerabilities'),
      googleNews('(ACN OR CISA OR NIS2 OR ransomware OR vulnerabilità) (cyber OR sicurezza)', 'Cybersecurity Italia', 'difese', 'milestone', 'cyber-it', 'it'),
      googleNews('(ransomware OR cyberattack OR hack OR breach) (CISA OR FBI OR Europol OR NCSC)', 'Cyber incidents', 'attacchi', 'milestone', 'cyber-incidents'),
      googleNews('(OFAC OR DOJ OR Europol OR sanctions) (hacker OR ransomware OR cyber)', 'Cyber attribution and sanctions', 'attori', 'sanction', 'cyber-attribution'),
      googleNews('(NIS2 OR DORA OR "cyber resilience act" OR EU cybersecurity directive)', 'EU cyber policy', 'politica', 'legislative', 'cyber-policy'),
      googleNews('(CISA OR Europol OR FBI) (operation OR takedown OR disruption) ransomware', 'Joint operations and takedowns', 'difese', 'milestone', 'cyber-defence'),
    ],
    laneRules: [
      { lens: 'politica', type: 'legislative', re: /\b(nis2|dora|directive|regulation|law|act|europa|commission|framework|compliance)\b/i },
      { lens: 'attori', type: 'sanction', re: /\b(sanction|ofac|indictment|charging|attribution|group|actor|doj)\b/i },
      { lens: 'attacchi', type: 'milestone', re: /\b(breach|ransomware|attack|hack|incident|malware|cyberattack|compromise)\b/i },
      { lens: 'difese', type: 'milestone', re: /\b(takedown|disruption|patch|fix|mitigation|operation|joint|catalog|cisa|europol)\b/i },
      { lens: 'vulnerabilita', type: 'milestone', re: /\b(cve|vulnerability|exploit|zero[- ]day|flaw|kev)\b/i },
    ],
    topicWords: /\b(cyber|cybersecurity|ransomware|malware|vulnerability|vulnerabilities|cve|exploit|zero-day|breach|hacker|hacking|nis2|dora|europol|cisa|fbi|ofac)\b/i,
    allowedHosts: [
      'cisa.gov', 'nist.gov', 'europa.eu', 'enisa.europa.eu', 'europol.europa.eu',
      'ncsc.gov.uk', 'nationalcrimeagency.gov.uk', 'justice.gov', 'treasury.gov',
      'acn.gov.it', 'gov.it', 'cert.pa.it', 'cert-agid.gov.it',
      'cve.org', 'nvd.nist.gov', 'cert.gov', 'reuters.com', 'bloomberg.com',
      'theguardian.com', 'bbc.com', 'politico.eu', 'apnews.com',
    ],
  },
  [DATACENTER_SLUG]: {
    slug: DATACENTER_SLUG,
    feeds: [
      googleNews('(data center OR datacenter OR data-centre) Italia Terna ARERA GSE', 'Data center Italia — rete ed energia', 'energia', 'milestone', 'dc-energy', 'it'),
      googleNews('(data center OR datacenter) Italia decreto DDL regione ARERA', 'Data center Italia — regolazione', 'regolazione', 'legislative', 'dc-regulation', 'it'),
      googleNews('(data center OR datacenter) Italia comune regione ricorso moratoria', 'Data center Italia — territorio', 'territorio', 'milestone', 'dc-territory', 'it'),
      googleNews('(data center OR datacenter) Italia Parlamento interrogazione audizione', 'Data center Italia — politica', 'politica', 'meeting', 'dc-politics', 'it'),
      googleNews('(data center OR datacenter) Italia investimento progetto operatore', 'Data center Italia — mercato', 'mercato', 'spending', 'dc-market', 'it'),
      googleNews('(data center OR datacenter) Italia acqua consumo ambiente', 'Data center Italia — ambiente', 'ambiente', 'milestone', 'dc-environment', 'it'),
    ],
    laneRules: [
      { lens: 'energia', type: 'milestone', re: /\b(terna|rete|grid|connession|energi|consumo|potenza|gw|mw|gse|power)\b/i },
      { lens: 'regolazione', type: 'legislative', re: /\b(decret|ddl|legge|deliber|circolare|norma|regolament|arera|acn|gazzetta)\b/i },
      { lens: 'territorio', type: 'milestone', re: /\b(comune|regione|comitato|ricorso|tar|moratoria|territori|manifestazione|accesso agli atti)\b/i },
      { lens: 'politica', type: 'meeting', re: /\b(parlamento|interrogazione|audizione|partito|ministro|governo|camera|senato)\b/i },
      { lens: 'mercato', type: 'spending', re: /\b(investiment|progetto|operatore|fondo|euro|milion|milard|annunci|acquist|sviluppo)\b/i },
      { lens: 'ambiente', type: 'milestone', re: /\b(acqua|ambiente|emission|sostenibil|suolo|clima|aria)\b/i },
      { lens: 'opinione', type: 'statement', re: /\b(comitato|cittadin|sondaggio|opinione|protesta|associazione)\b/i },
    ],
    topicWords: /\b(data center|datacenter|data-centre|terna|arera|gse|acn|consumo energetico|server|cloud|infrastruttura digitale)\b/i,
    allowedHosts: [
      'gazzettaufficiale.it', 'gov.it', 'mise.gov.it', 'mase.gov.it', 'terna.it', 'arera.it',
      'acn.gov.it', 'gse.it', 'camera.it', 'senato.it', 'regioni.it', 'comune.*',
      'ansa.it', 'repubblica.it', 'corriere.it', 'sole24ore.com', 'ilsole24ore.com',
      'radiocor.ilsole24ore.com', 'repubblica.it', 'corriere.it', 'lastampa.it', 'ilgiorno.it',
      'milanofinanza.it', 'corrierecomunicazioni.it', 'canaleenergia.com', 'theinnovationgroup.it',
      'reuters.com', 'europa.eu',
    ],
  },
  [WORK_AUTOMATION_SLUG]: {
    slug: WORK_AUTOMATION_SLUG,
    feeds: [
      googleNews(
        '("artificial intelligence" OR automation OR robotics) (workplace OR workers OR employment OR jobs)',
        'Work & automation — technologies',
        'technologies',
        'milestone',
        'work-technologies',
      ),
      googleNews(
        '(automation OR robotics OR "artificial intelligence") (manufacturing OR logistics OR healthcare OR retail) (workers OR jobs OR employment)',
        'Work & automation — sectors',
        'sectors',
        'milestone',
        'work-sectors',
      ),
      googleNews(
        '("AI Act" OR "algorithmic management" OR "automated decision-making" OR "labor law") (work OR employment OR workers)',
        'Work & automation — rules',
        'rules',
        'legislative',
        'work-rules',
      ),
      googleNews(
        '(automation OR "artificial intelligence") (layoffs OR hiring OR workforce OR jobs) company',
        'Work & automation — company announcements',
        'companies',
        'milestone',
        'work-companies',
      ),
      googleNews(
        '(automation OR "artificial intelligence") (union OR workers OR workplace) (says OR warns OR statement)',
        'Work & automation — public discourse',
        'discourse',
        'statement',
        'work-discourse',
      ),
    ],
    laneRules: [
      { lens: 'rules', type: 'legislative', re: /\b(law|legislation|directive|regulation|bill|contract|bargaining|union|act)\b/i },
      { lens: 'companies', type: 'milestone', re: /\b(layoff|redundan|workforce|hiring|job cuts|restructur|company)\b/i },
      { lens: 'sectors', type: 'milestone', re: /\b(manufactur|logistics|healthcare|retail|transport|sector|occupation)\b/i },
      { lens: 'discourse', type: 'statement', re: /\b(says|said|warns|statement|workers|union|survey|opinion)\b/i },
      { lens: 'technologies', type: 'milestone', re: /\b(automation|robot|artificial intelligence| AI |machine learning|deployment|adoption)\b/i },
    ],
    topicWords: /(?=.*\b(?:work|worker|workplace|employment|job|jobs|labor|labour|occupation|workforce|union)\b)(?=.*\b(?:automation|automated|robot|robotics|artificial intelligence|AI|algorithmic|machine learning)\b)/i,
    allowedHosts: [
      'ilo.org', 'oecd.org', 'eurofound.europa.eu', 'ec.europa.eu', 'europa.eu',
      'dol.gov', 'bls.gov', 'gov.uk', 'acas.org.uk', 'congress.gov',
      'reuters.com', 'apnews.com', 'bloomberg.com', 'ft.com', 'wsj.com',
      'nytimes.com', 'theguardian.com', 'bbc.com', 'bbc.co.uk', 'politico.eu',
      'euractiv.com', 'cnbc.com', 'techcrunch.com', 'theverge.com', 'wired.com',
    ],
  },
};

export function getDiscoveryProfile(slug: string): DiscoveryProfile | null {
  return DISCOVERY_PROFILES[slug] ?? null;
}
