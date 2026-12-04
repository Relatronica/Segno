import { Bot, Radar, Server, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import { getHomeSnapshot, unifiedTheme } from '@/lib/data/trasparenza';
import { cyberEvents } from '@/lib/data/cyber-history';
import { dcEvents } from '@/lib/data/dc-history';
import { workAutomationEvents } from '@/lib/data/work-automation-history';
import { warTechEvents } from '@/lib/data/war-tech-history';
import { paths } from '@/lib/seo';

const homeSnapshot = getHomeSnapshot();
const currentYear = new Date().getFullYear();

/** First and last year a set of dated events covers. */
function rangeOf(events: { date: string }[]): { fromYear: number; toYear: number; count: number } {
  const years = events.map((event) => Number(event.date.slice(0, 4)));
  return {
    fromYear: Math.min(...years),
    toYear: Math.max(...years),
    count: events.length,
  };
}

export type CatalogEntry = {
  key: string;
  href: string;
  color: string;
  icon: LucideIcon;
  nameKey:
    | 'ecosystemAI'
    | 'ecosystemCyber'
    | 'ecosystemDatacenter'
    | 'ecosystemWork'
    | 'ecosystemWarTech';
  standfirstKey:
    | 'standfirstAI'
    | 'standfirstCyber'
    | 'standfirstDatacenter'
    | 'standfirstWork'
    | 'standfirstWarTech';
  range: { fromYear: number; toYear: number; count: number };
  flagship: boolean;
};

/** The catalogue: every timeline in the registry, with its own colour. */
export const catalog: CatalogEntry[] = [
  {
    key: 'ai',
    href: paths.timeline,
    color: '#3b6fe0',
    icon: Sparkles,
    nameKey: 'ecosystemAI',
    standfirstKey: 'standfirstAI',
    range: {
      fromYear: homeSnapshot.fromYear,
      toYear: homeSnapshot.toYear,
      count: homeSnapshot.eventCount,
    },
    flagship: true,
  },
  {
    key: 'cybersecurity',
    href: '/t/cybersecurity',
    color: '#d97706',
    icon: ShieldCheck,
    nameKey: 'ecosystemCyber',
    standfirstKey: 'standfirstCyber',
    range: rangeOf(cyberEvents),
    flagship: false,
  },
  {
    key: 'datacenter',
    href: '/t/datacenter',
    color: '#0f9d8f',
    icon: Server,
    nameKey: 'ecosystemDatacenter',
    standfirstKey: 'standfirstDatacenter',
    range: rangeOf(dcEvents),
    flagship: false,
  },
  {
    key: 'work-automation',
    href: '/t/work-automation',
    color: '#7c5cff',
    icon: Bot,
    nameKey: 'ecosystemWork',
    standfirstKey: 'standfirstWork',
    range: rangeOf(workAutomationEvents),
    flagship: false,
  },
  {
    key: 'war-tech',
    href: '/t/war-tech',
    color: '#b3382c',
    icon: Radar,
    nameKey: 'ecosystemWarTech',
    standfirstKey: 'standfirstWarTech',
    range: rangeOf(warTechEvents),
    flagship: false,
  },
];

export const axisFrom = Math.min(...catalog.map((entry) => entry.range.fromYear));
export const axisTo = Math.max(...catalog.map((entry) => entry.range.toYear), currentYear);
export const axisTicks = Array.from({ length: 5 }, (_, index) =>
  Math.round(axisFrom + ((axisTo - axisFrom) * index) / 4),
);

export const totalEvents = catalog.reduce((sum, entry) => sum + entry.range.count, 0);

export const latestDate =
  [
    ...unifiedTheme.events,
    ...cyberEvents,
    ...dcEvents,
    ...workAutomationEvents,
    ...warTechEvents,
  ]
    .map((event) => event.date)
    .sort()
    .at(-1) ?? `${currentYear}-01-01`;
