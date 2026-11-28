'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Link2, type LucideIcon } from 'lucide-react';
import {
  formatAmount,
  formatEventDate,
  formatEventRange,
  MODALITY_META,
  orderedModalities,
  type LobbyPerson,
  type TimelineEvent,
} from '@/lib/data/trasparenza';
import { localIsoDate, offsetIsoDate } from '@/lib/dates';
import { axisMap, lensOf } from '@/lib/trasparenza/spec';
import { EVENT_META, MODALITY_ICON, SENTIMENT_META } from './meta';
import { useTimelineSpec } from './TimelineSpecProvider';
import { ActorMark, hasActorMark, hasLaneGlyph, LaneMark } from './ActorMark';
import { PersonAvatar } from './PersonAvatar';
import { paths } from '@/lib/seo';
import { cn } from '@/lib/utils';

type ActorChip = { name: string; color: string };

/**
 * Where the feed is, expressed so the chart can draw a *continuous* playhead:
 * the row nearest the focus line, the row after it (older), and how far past
 * the first we are. The chart interpolates between the two marks, so the line
 * glides instead of jumping once per day.
 */
export type ScrubState = {
  id: string;
  /** Feed-order successor (older). Null on the last row. */
  nextId: string | null;
  /** Progress from `id`'s row to `nextId`'s row, 0…1. */
  frac: number;
};

type Props = {
  events: TimelineEvent[];
  /** Newest → oldest (already sorted by parent) */
  locale: 'it' | 'en';
  people: Record<string, LobbyPerson>;
  actors?: Record<string, ActorChip>;
  activeId: string | null;
  onSelect: (id: string) => void;
  /** Feed scroll position → temporal playhead on the chart (no selection) */
  onScrub?: (state: ScrubState | null) => void;
  sentimentLabel?: (tag: string) => string;
  typeLabel?: (type: string) => string;
  lensLabel?: (lens: string) => string;
  sentimentNote?: string;
  /** Shown instead of sentimentNote on automatic headline pins */
  autoNote?: string;
  autoLabel?: string;
  sourceLabel: string;
  /** Label for the internal permalink to the single-event page */
  permalinkLabel?: string;
  permalinkHint?: string;
  /**
   * The path a pin's permalink hangs off (`<base>?event=<id>`). A string, not a
   * function: the page that owns this feed is a server component and cannot
   * pass closures to a client one. Absent, the flagship's own event page.
   */
  eventBase?: string;
  todayLabel: string;
  yesterdayLabel: string;
  /** `{count}` placeholder for the per-day counter */
  countLabel: string;
  emptyLabel: string;
  className?: string;
};

const FOCUS_OFFSET = 56;

function sourceHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** Newest → oldest is already guaranteed by the parent, so insertion order holds. */
function groupByDay(events: TimelineEvent[]): { date: string; items: TimelineEvent[] }[] {
  const map = new Map<string, TimelineEvent[]>();
  for (const event of events) {
    const key = event.date.slice(0, 10);
    const list = map.get(key) ?? [];
    list.push(event);
    map.set(key, list);
  }
  return [...map.entries()].map(([date, items]) => ({ date, items }));
}

/**
 * One round marker per row, the same size everywhere. Who is speaking wins: a
 * face, then the row's own mark, then the actor's, then the event icon on the
 * lane's tint — so identity reads at a glance without a card-sized media box.
 */
function FeedBadge({
  person,
  actorId,
  actorColor,
  laneColor,
  laneGlyph,
  TypeIcon,
}: {
  person?: LobbyPerson;
  actorId?: string;
  actorColor?: string;
  laneColor: string;
  laneGlyph?: string;
  TypeIcon: LucideIcon;
}) {
  if (person) return <PersonAvatar person={person} size="sm" />;
  if (hasLaneGlyph(laneGlyph)) return <LaneMark glyph={laneGlyph} color={laneColor} size={24} round />;
  if (hasActorMark(actorId)) return <ActorMark actorId={actorId} color={actorColor} size={24} round />;

  return (
    <span
      aria-hidden
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-1 ring-border/40"
      style={{ backgroundColor: `${laneColor}1f`, color: laneColor }}
    >
      <TypeIcon className="h-3 w-3" />
    </span>
  );
}

export function TimelineFeed({
  events,
  locale,
  people,
  actors = {},
  activeId,
  onSelect,
  onScrub,
  sentimentLabel,
  typeLabel,
  lensLabel,
  sentimentNote,
  autoNote,
  autoLabel,
  sourceLabel,
  permalinkLabel,
  permalinkHint,
  eventBase,
  todayLabel,
  yesterdayLabel,
  countLabel,
  emptyLabel,
  className = '',
}: Props) {
  const spec = useTimelineSpec();
  const lensAxes = axisMap(spec.lenses);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const syncLock = useRef<'external' | 'self' | null>(null);
  const scrollRaf = useRef(0);

  const today = localIsoDate();
  const yesterday = offsetIsoDate(-1);
  const groups = groupByDay(events);

  useEffect(() => {
    if (!activeId) return;
    const el = itemRefs.current.get(activeId);
    const root = scrollerRef.current;
    if (!el || !root) return;
    if (syncLock.current === 'self') return;

    syncLock.current = 'external';
    const top = el.offsetTop - FOCUS_OFFSET;
    root.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    const t = window.setTimeout(() => {
      syncLock.current = null;
    }, 380);
    return () => window.clearTimeout(t);
  }, [activeId]);

  const scrubIdRef = useRef<string | null>(null);
  /** Row under the playhead: mirrors the cursor shown on the timeline. */
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const pickFocused = () => {
    const root = scrollerRef.current;
    if (!root || events.length === 0) return;
    if (syncLock.current === 'external') return;

    // Rows in feed order (newest → oldest), tied to their offset in the list.
    const rows: { id: string; top: number }[] = [];
    for (const event of events) {
      const node = itemRefs.current.get(event.id);
      if (node) rows.push({ id: event.id, top: node.offsetTop });
    }
    if (rows.length === 0) return;

    const target = root.scrollTop + FOCUS_OFFSET;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < rows.length; i++) {
      const dist = Math.abs(rows[i].top - target);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }

    const current = rows[best];
    const next = rows[best + 1];
    const span = next ? next.top - current.top : 0;
    const frac = span > 0 ? Math.min(1, Math.max(0, (target - current.top) / span)) : 0;

    if (current.id !== scrubIdRef.current) {
      scrubIdRef.current = current.id;
      setFocusedId(current.id);
    }
    onScrub?.({ id: current.id, nextId: next ? next.id : null, frac });
  };

  const onScroll = () => {
    if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    scrollRaf.current = requestAnimationFrame(pickFocused);
  };

  const dayLabel = (date: string) => {
    if (date === today) return todayLabel;
    if (date === yesterday) return yesterdayLabel;
    return formatEventDate(date, locale);
  };

  return (
    <div className={cn('flex h-full min-h-0 flex-col', className)}>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin]"
      >
        {events.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <div className="relative pb-8">
            {groups.map((group) => (
              <section key={group.date}>
                <header className="sticky top-0 z-10 flex items-baseline gap-2 border-b border-border/40 bg-background/95 px-3 py-2 backdrop-blur">
                  <time
                    dateTime={group.date}
                    className="text-[13px] font-semibold tracking-tight text-foreground"
                  >
                    {dayLabel(group.date)}
                  </time>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {countLabel.replace('{count}', String(group.items.length))}
                  </span>
                </header>

                <ul>
                  {group.items.map((event) => {
                    const person = event.personId ? people[event.personId] : undefined;
                    const actor = event.actorId ? actors[event.actorId] : undefined;
                    const active = event.id === activeId;
                    /** Under the timeline playhead but not selected: a lighter echo. */
                    const focused = !active && event.id === focusedId;
                    const sentimentMeta = event.sentiment
                      ? SENTIMENT_META[event.sentiment]
                      : null;
                    const typeMeta = EVENT_META[event.type];
                    const TypeIcon = typeMeta.icon;
                    const lens = lensOf(event, spec);
                    const laneColor = lensAxes.get(lens)?.color ?? 'currentColor';
                    const note = event.origin === 'auto' ? autoNote : sentimentNote;
                    const body = event.detail?.[locale] ?? event.summary[locale];
                    const modalities = event.modalities?.length
                      ? orderedModalities(event.modalities)
                      : null;

                    return (
                      <li
                        key={event.id}
                        ref={(node) => {
                          if (node) itemRefs.current.set(event.id, node);
                          else itemRefs.current.delete(event.id);
                        }}
                        className={cn(
                          'border-b border-border/30 transition-colors',
                          active
                            ? 'bg-mark-muted/40'
                            : focused
                              ? 'bg-mark-muted/20'
                              : '',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => onSelect(event.id)}
                          className={cn(
                            'relative flex w-full gap-3 px-3 py-3 text-left',
                            !active && !focused && 'hover:bg-muted/25',
                          )}
                          aria-expanded={active}
                          aria-current={active ? 'true' : undefined}
                        >
                          <span
                            aria-hidden
                            className="absolute inset-y-2 left-0 w-[3px] rounded-r-full"
                            style={{ backgroundColor: laneColor }}
                          />

                          <FeedBadge
                            person={person}
                            actorId={event.actorId}
                            actorColor={actor?.color}
                            laneColor={laneColor}
                            laneGlyph={spec.lensGlyphs[lens]}
                            TypeIcon={TypeIcon}
                          />

                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              <span
                                aria-hidden
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: laneColor }}
                              />
                              <span className="truncate">
                                {lensLabel ? lensLabel(lens) : lensAxes.get(lens)?.label?.[locale] ?? lens}
                              </span>
                              {typeLabel && (
                                <>
                                  <span aria-hidden>·</span>
                                  <span className="truncate">{typeLabel(event.type)}</span>
                                </>
                              )}
                              {event.origin === 'auto' && autoLabel && (
                                <>
                                  <span aria-hidden>·</span>
                                  <span className="truncate">{autoLabel}</span>
                                </>
                              )}
                              {/* Glyphs only: the row is already a line of
                                  words, and the names repeat on hover. */}
                              {modalities && (
                                <span className="flex shrink-0 items-center gap-1 text-muted-foreground">
                                  {modalities.map((modality) => {
                                    const ModalityIcon = MODALITY_ICON[modality];
                                    return (
                                      <ModalityIcon
                                        key={modality}
                                        className="h-3 w-3"
                                        aria-hidden
                                      />
                                    );
                                  })}
                                  <span className="sr-only">
                                    {modalities
                                      .map((modality) => MODALITY_META[modality].label[locale])
                                      .join(', ')}
                                  </span>
                                </span>
                              )}
                              {event.sentiment && sentimentLabel && sentimentMeta && (
                                <span
                                  className={cn(
                                    'ml-auto shrink-0 rounded px-1.5 py-px font-mono text-[10px] font-medium',
                                    sentimentMeta.bg,
                                    sentimentMeta.color,
                                  )}
                                >
                                  {sentimentLabel(event.sentiment)}
                                </span>
                              )}
                              {!event.sentiment && (event.benchmarkLabel || event.benchmarkMetric) && (
                                <span className="ml-auto shrink-0 rounded bg-sky-500/15 px-1.5 py-px font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300 ring-1 ring-sky-500/30">
                                  {event.benchmarkLabel ?? `${event.benchmarkMetric?.name} ${event.benchmarkMetric?.value}`}
                                </span>
                              )}
                            </span>

                            <span
                              className={cn(
                                'mt-1 block text-[13px] leading-snug',
                                active ? 'font-medium text-foreground' : 'text-foreground/90',
                              )}
                            >
                              {event.title[locale]}
                            </span>
                            {event.duration && (
                              <time
                                dateTime={event.date}
                                className="mt-1 block font-mono text-[10px] tabular-nums text-muted-foreground"
                              >
                                {formatEventRange(event.date, event.duration, locale)}
                              </time>
                            )}

                            {!active && (
                              <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-muted-foreground">
                                {event.summary[locale]}
                              </span>
                            )}
                          </span>
                        </button>

                        {active && (
                          <div className="animate-in fade-in slide-in-from-top-1 space-y-3 px-3 pb-4 pl-12 duration-200">
                            {person && (
                              <p className="text-[12px] leading-snug text-muted-foreground">
                                <span className="font-medium text-foreground/80">
                                  {person.name}
                                </span>
                                {person.role[locale] ? ` · ${person.role[locale]}` : ''}
                              </p>
                            )}

                            {actor && (
                              <p className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                                <span
                                  className="h-1.5 w-1.5 rounded-full ring-1 ring-inset ring-black/10 dark:ring-white/25"
                                  style={{ backgroundColor: actor.color }}
                                />
                                {actor.name}
                              </p>
                            )}

                            {event.sentiment && note && (
                              <p className="text-[11px] leading-relaxed text-muted-foreground">
                                {note}
                              </p>
                            )}

                            {event.quote && (
                              <blockquote className="border-l-2 border-mark/35 pl-2.5 text-[13px] italic leading-relaxed text-foreground/90">
                                “{event.quote[locale]}”
                              </blockquote>
                            )}

                            <p className="text-[13px] leading-relaxed text-muted-foreground">
                              {body}
                            </p>

                            {event.amountEur != null && (
                              <p
                                className={cn(
                                  'font-mono text-sm font-semibold',
                                  event.type === 'sanction'
                                    ? 'text-red-800 dark:text-red-300'
                                    : 'text-amber-800 dark:text-amber-300',
                                )}
                              >
                                {event.type === 'sanction' ? '' : '~ '}
                                {formatAmount(event.amountEur, locale)}
                              </p>
                            )}

                            <a
                              href={event.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex max-w-full items-start gap-1.5 text-[12px] text-foreground underline-offset-4 hover:underline"
                            >
                              <span className="min-w-0">
                                <span className="font-medium">
                                  {sourceLabel}: {event.sourceLabel[locale]}
                                </span>
                                <span className="mt-0.5 block truncate font-mono text-[10px] text-muted-foreground no-underline">
                                  {sourceHost(event.sourceUrl)}
                                </span>
                              </span>
                              <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
                            </a>

                            {permalinkLabel && (
                              <a
                                href={
                                  eventBase
                                    ? `${eventBase}?event=${encodeURIComponent(event.id)}`
                                    : paths.timelineEvento(event.id)
                                }
                                title={permalinkHint}
                                className="inline-flex max-w-full items-center gap-1.5 text-[12px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                              >
                                <Link2 className="h-3 w-3 shrink-0" />
                                {permalinkLabel}
                              </a>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
