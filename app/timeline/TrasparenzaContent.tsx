'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, PanelRight, RotateCcw, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useT } from '@/lib/i18n/useT';
import { cn } from '@/lib/utils';
import type { PositionStance, ThesisReading, TimelineEvent } from '@/lib/data/trasparenza';
import { localIsoDate } from '@/lib/dates';
import { type MarketSeries } from '@/lib/data/market';
import { signalToTimelineEvent } from '@/lib/pipeline/signals';
import type { AutoSignal } from '@/lib/pipeline/types';
import type { PublicTimeline } from '@/lib/db/public';
import {
  DEFAULT_TEXT_INDEX,
  PRESENT_PIN_ID,
  TEXT_LEVELS,
  defaultCollapsedFor,
  defaultCollapsedLenses,
} from '@/lib/trasparenza/constants';
import { haystack, matchesTerms, queryTerms } from '@/lib/trasparenza/search';
import { axisMap, lensOf, seriesTickers } from '@/lib/trasparenza/spec';
import {
  buildTrasparenzaSearch,
  parseTrasparenzaSearch,
  type TrasparenzaUrlState,
} from '@/lib/trasparenza/url';
import { FilterSidebar } from '@/components/trasparenza/FilterSidebar';
import { LaneTimeline, type LaneTimelineHandle } from '@/components/trasparenza/LaneTimeline';
import { useTimelineSpec } from '@/components/trasparenza/TimelineSpecProvider';
import { TimelineFeed, type ScrubState } from '@/components/trasparenza/TimelineFeed';
import { ZOOM_LEVELS } from '@/lib/trasparenza/scale';

/** No snapshot, no band: an empty series set keeps the chart from drawing one. */
const NO_MARKET: MarketSeries[] = [];

/** Offset timeline chrome below the floating header */
const CHROME_TOP = 'calc(var(--nav-clearance) + 0.5rem)';

/** The scale cluster's square buttons and its read-out chips. */
const SCALE_BTN =
  'inline-flex h-8 w-8 items-center justify-center gap-0.5 text-muted-foreground/80 transition-colors hover:bg-background/70 hover:text-foreground disabled:pointer-events-none disabled:opacity-35 sm:h-9 sm:w-9';
const SCALE_CHIP =
  'inline-flex h-8 min-w-6 items-center justify-center px-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-background/70 hover:text-foreground disabled:pointer-events-none disabled:opacity-60 sm:h-9 sm:min-w-8';

/** Order-free comparison, so the URL stays clean while a set is untouched. */
function sameLensSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const set = new Set(a);
  return b.every((lens) => set.has(lens));
}

type PersonMap = Record<string, { name: string; shortName: string; role: { it: string; en: string } }>;
type ActorMap = Record<string, { name: string; shortName: string }>;

/** Everything the free-text search looks at on a curated pin. */
function eventHaystack(
  event: TimelineEvent,
  people: PersonMap,
  actors: ActorMap,
): string {
  const person = event.personId ? people[event.personId] : undefined;
  const actor = event.actorId ? actors[event.actorId] : undefined;
  return haystack([
    event.date,
    event.duration?.endDate,
    event.title.it,
    event.title.en,
    event.summary.it,
    event.summary.en,
    event.detail?.it,
    event.detail?.en,
    event.quote?.it,
    event.quote?.en,
    event.sourceLabel.it,
    event.sourceLabel.en,
    event.sourceUrl,
    person?.name,
    person?.shortName,
    person?.role.it,
    person?.role.en,
    actor?.name,
    actor?.shortName,
  ]);
}

/** Same, for automatic headline signals (no quote). */
function signalHaystack(signal: AutoSignal, people: PersonMap, actors: ActorMap): string {
  const person = signal.personId ? people[signal.personId] : undefined;
  const actor = signal.actorId ? actors[signal.actorId] : undefined;
  return haystack([
    signal.date,
    signal.title.it,
    signal.title.en,
    signal.summary.it,
    signal.summary.en,
    signal.sourceLabel.it,
    signal.sourceLabel.en,
    signal.sourceUrl,
    person?.name,
    person?.shortName,
    actor?.name,
    actor?.shortName,
  ]);
}

function yearsCoveredByEvent(event: TimelineEvent): string[] {
  const start = Number(event.date.slice(0, 4));
  const currentYear = Number(localIsoDate().slice(0, 4));
  const end = Math.min(
    Number(event.duration?.endDate?.slice(0, 4) ?? currentYear),
    currentYear,
  );
  if (!Number.isInteger(start) || !Number.isInteger(end) || end < start) {
    return [event.date.slice(0, 4)];
  }
  return Array.from({ length: end - start + 1 }, (_, index) => String(start + index));
}

export default function TrasparenzaContent({
  marketSeries = NO_MARKET,
  initialTimeline,
  eventBase,
}: {
  /** Closes of the listed actors, read from the store on the server. */
  marketSeries?: MarketSeries[];
  /**
   * First paint of the live timeline, read from Postgres on the server. The
   * client re-fetches on mount, so this only removes the gap between the
   * bundled base and the corrections the database holds.
   */
  initialTimeline?: PublicTimeline;
  /**
   * Where a pin's permalink points. The flagship opens its own event page; a
   * registry timeline has none, so it points back at itself (`?event=<id>`).
   * A base path — a string, not a closure: this component is a client one and
   * its page is a server component.
   */
  eventBase?: string;
}) {
  const t = useT();
  const locale = useAppStore((s) => s.locale) as 'it' | 'en';
  /** The timeline's ontology: lenses, forms and tags come from here, not the domain. */
  const spec = useTimelineSpec();
  const lensAxes = useMemo(() => axisMap(spec.lenses), [spec]);
  const lensKeys = useMemo(() => spec.lenses.map((axis) => axis.key), [spec]);
  const sentimentKeys = useMemo(() => spec.sentimentTags.map((axis) => axis.key), [spec]);
  /** The snapshot is global: keep only the lines this timeline's spec declares. */
  const market = useMemo(() => {
    const tickers = new Set(seriesTickers(spec));
    return marketSeries.filter((series) => tickers.has(series.ticker));
  }, [marketSeries, spec]);

  const matchingInitialTimeline =
    initialTimeline?.slug === spec.track.slug ? initialTimeline : undefined;

  const [dbEvents, setDbEvents] = useState<TimelineEvent[]>(
    () => matchingInitialTimeline?.events ?? [],
  );
  const [publishedEvents, setPublishedEvents] = useState<TimelineEvent[]>(
    () => matchingInitialTimeline?.published ?? [],
  );
  const [autoSignals, setAutoSignals] = useState<AutoSignal[]>(
    () => matchingInitialTimeline?.signals ?? [],
  );
  const [readings, setReadings] = useState<ThesisReading[]>(
    () => matchingInitialTimeline?.readings ?? [],
  );
  const [presentFocusToken, setPresentFocusToken] = useState(0);
  const [focusEventToken, setFocusEventToken] = useState(0);
  /** Chart density step; the chart anchors each change, the chrome only shows it. */
  const [zoom, setZoom] = useState(1);
  /** Type step for the chart only; the feed and the sidebars keep their own size. */
  const [textIndex, setTextIndex] = useState(DEFAULT_TEXT_INDEX);
  const timelineRef = useRef<LaneTimelineHandle>(null);

  useEffect(() => {
    let cancelled = false;
    const slug = spec.track.slug;

    // If navigation reuses the component without a keyed remount, never retain
    // the previous timeline's SSR or live state while the new projection arrives.
    if (!matchingInitialTimeline) {
      setDbEvents([]);
      setPublishedEvents([]);
      setAutoSignals([]);
      setReadings([]);
    }

    const loadPublished = () => {
      fetch(`/api/pipeline/published?timeline=${encodeURIComponent(slug)}`, { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: PublicTimeline | null) => {
          if (cancelled || !data || (data.slug && data.slug !== slug)) return;
          setDbEvents(data.events ?? []);
          setPublishedEvents(data.published ?? []);
          setAutoSignals(data.signals ?? []);
          setReadings(data.readings ?? []);
        })
        .catch(() => {
          /* pipeline optional offline */
        });
    };

    loadPublished();
    window.addEventListener('focus', loadPublished);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', loadPublished);
    };
  }, [matchingInitialTimeline, spec.track.slug]);

  /** The timeline's own reading frame, from the spec — not from the domain. */
  const track = spec.track;

  /**
   * The database holds the content, already corrected: `hidden` drops a row,
   * an edit is a column. Here we only pin the closing "today" mark to the
   * calendar and never let a pin run past it.
   */
  const events = useMemo(() => {
    const today = localIsoDate();
    const merge = (e: TimelineEvent): TimelineEvent => {
      if (e.id === PRESENT_PIN_ID) return { ...e, date: today };
      return e.date > today ? { ...e, date: today } : e;
    };

    const byId = new Map<string, TimelineEvent>();
    for (const e of dbEvents) byId.set(e.id, merge(e));
    for (const e of publishedEvents) byId.set(e.id, merge(e));
    return [...byId.values()];
  }, [dbEvents, publishedEvents]);

  const allYears = useMemo(() => {
    const years = [
      ...events.flatMap(yearsCoveredByEvent),
      ...autoSignals.map((s) => s.date.slice(0, 4)),
    ];
    return [...new Set(years)].sort();
  }, [events, autoSignals]);

  const [selectedActor, setSelectedActor] = useState<string | 'all'>('all');
  const [selectedPerson, setSelectedPerson] = useState<string | 'all'>('all');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([...track.filterTypes]);
  const [selectedYears, setSelectedYears] = useState<string[]>(allYears);
  const [selectedSentiments, setSelectedSentiments] = useState<string[]>(sentimentKeys);
  /** Domain lenses kept on the axis. All of them by default. */
  const [selectedLenses, setSelectedLenses] = useState<string[]>(lensKeys);
  /** Lenses drawn as a compact strip. View-only: the data stays on the axis. */
  const [collapsedLenses, setCollapsedLenses] = useState<string[]>(() => defaultCollapsedLenses(spec));
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrubId, setScrubId] = useState<string | null>(null);
  /**
   * Live feed position for the chart playhead. Written on every scroll frame,
   * read by `LaneTimeline` on its own frame loop: only the id reaches state, so
   * a continuous cursor costs no React render per frame.
   */
  const scrubRef = useRef<ScrubState | null>(null);
  /** Last id mirrored into state: the ref carries the per-frame churn instead. */
  const scrubIdRef = useRef<string | null>(null);
  const handleScrub = useCallback((state: ScrubState | null) => {
    scrubRef.current = state;
    const id = state?.id ?? null;
    if (id !== scrubIdRef.current) {
      scrubIdRef.current = id;
      setScrubId(id);
    }
  }, []);
  /** One panel on the right: filters and chronology are its two sections. */
  const [panelOpen, setPanelOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<'filters' | 'feed'>('feed');
  /** Active claim under test. Scopes statements to its recorded readings. */
  const [selectedThesis, setSelectedThesis] = useState<string | 'all'>('all');
  const [query, setQuery] = useState('');
  /** Set once the query string has been read, so filters are never reset by the first render. */
  const [urlApplied, setUrlApplied] = useState(false);
  const [pendingEvent, setPendingEvent] = useState<string | null>(null);
  /** A `?year=` in the URL wins over the "merge new years as data arrives" rule. */
  const explicitYears = useRef(false);

  /** Defaults used when the URL leaves a filter open. */
  const defaults = useRef({ types: [...track.filterTypes], years: allYears });

  useEffect(() => {
    defaults.current = { types: [...track.filterTypes], years: allYears };
  }, [track.filterTypes, allYears]);

  const applyUrlState = useCallback((parsed: TrasparenzaUrlState) => {
    setSelectedPerson(parsed.person ?? 'all');
    setSelectedActor(parsed.actor ?? 'all');
    setSelectedTypes(parsed.types ?? defaults.current.types);
    explicitYears.current = Boolean(parsed.years);
    // `defaults.current.years` può essere vuoto se i dati arrivano dopo il mount
    // (fetch Postgres più lento del render, o initialTimeline assente).
    // In quel caso non sovrascriviamo l'anno corrente: il merge nell'effect
    // su `allYears` recupererà non appena i dati saranno disponibili.
    if (parsed.years) {
      setSelectedYears(parsed.years);
    } else if (defaults.current.years.length > 0) {
      setSelectedYears(defaults.current.years);
    }
    // Se defaults.current.years è ancora [] (dati non ancora arrivati) lasciamo
    // selectedYears invariato: l'effect su [allYears, urlApplied] lo correggerà.
    setSelectedSentiments(parsed.sentiments ?? sentimentKeys);
    setSelectedLenses(parsed.lenses ?? lensKeys);
    setCollapsedLenses(parsed.collapsedLenses ?? defaultCollapsedFor(spec, parsed.lenses));
    setQuery(parsed.q ?? '');
    setSelectedThesis(parsed.thesis ?? 'all');

    if (parsed.event) {
      setPendingEvent(parsed.event);
      setPanelTab('feed');
      setPanelOpen(true);
    } else {
      setPendingEvent(null);
      setActiveId(null);
    }
  }, [spec, sentimentKeys, lensKeys]);

  useEffect(() => {
    applyUrlState(parseTrasparenzaSearch(window.location.search, spec));
    setUrlApplied(true);
  }, [applyUrlState, spec]);

  useEffect(() => {
    const onPop = () => applyUrlState(parseTrasparenzaSearch(window.location.search, spec));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [applyUrlState, spec]);

  useEffect(() => {
    if (!urlApplied) return;
    if (explicitYears.current) return;
    setSelectedYears((prev) => {
      const merged = [...new Set([...prev, ...allYears])].sort();
      if (merged.length === prev.length && merged.every((y, i) => y === prev[i])) return prev;
      return merged;
    });
  }, [allYears, urlApplied]);

  /** Mirror the current view into the query string so any state is shareable. */
  useEffect(() => {
    if (!urlApplied) return;
    const timer = window.setTimeout(() => {
      /* A narrowed view opens its lens: the collapse default follows the link. */
      const requestedLenses =
        selectedLenses.length < lensKeys.length ? selectedLenses : undefined;
      const search = buildTrasparenzaSearch({
        person: selectedPerson !== 'all' ? selectedPerson : undefined,
        actor: selectedActor !== 'all' ? selectedActor : undefined,
        types: selectedTypes.length < track.filterTypes.length ? selectedTypes : undefined,
        years: selectedYears.length < allYears.length ? selectedYears : undefined,
        sentiments:
          selectedSentiments.length < sentimentKeys.length ? selectedSentiments : undefined,
        lenses: selectedLenses.length < lensKeys.length ? selectedLenses : undefined,
        collapsedLenses: sameLensSet(collapsedLenses, defaultCollapsedFor(spec, requestedLenses))
          ? undefined
          : collapsedLenses,
        q: query.trim() || undefined,
        event: activeId && !activeId.startsWith('auto-day-') ? activeId : undefined,
        thesis: selectedThesis !== 'all' ? selectedThesis : undefined,
      });
      const next = `${window.location.pathname}${search}`;
      if (next !== `${window.location.pathname}${window.location.search}`) {
        window.history.replaceState(null, '', next);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [
    urlApplied,
    selectedPerson,
    selectedActor,
    selectedTypes,
    selectedYears,
    selectedSentiments,
    selectedLenses,
    collapsedLenses,
    query,
    activeId,
    selectedThesis,
    track.filterTypes,
    allYears,
    spec,
    lensKeys,
    sentimentKeys,
  ]);

  const actorMap = useMemo(
    () => Object.fromEntries(spec.actors.map((a) => [a.id, a])),
    [spec.actors],
  );

  const personMap = useMemo(
    () => Object.fromEntries(spec.people.map((p) => [p.id, p])),
    [spec.people],
  );

  /** The filterable roster: a subset of the spec's people, per the track. */
  const filterPeople = useMemo(
    () => spec.people.filter((person) => track.peopleIds.includes(person.id)),
    [spec.people, track.peopleIds],
  );

  const needles = useMemo(() => queryTerms(query), [query]);

  const theses = spec.theses;
  const activeThesis = useMemo(
    () => theses.find((thesis) => thesis.slug === selectedThesis) ?? null,
    [theses, selectedThesis],
  );

  /**
   * Readings recorded on the active thesis, resolved against the published
   * events. A reading without its quote does not appear: the evidence is the
   * condition for being on the board.
   */
  const thesisReadings = useMemo(() => {
    if (!activeThesis) return null;
    const eventsById = new Map(events.map((e) => [e.id, e]));
    return readings
      .filter((reading) => reading.thesisId === activeThesis.id)
      .flatMap((reading) => {
        const event = eventsById.get(reading.eventId);
        return event ? [{ event, stance: reading.stance, note: reading.note }] : [];
      });
  }, [activeThesis, events, readings]);

  const thesisReadingsById = useMemo(
    () =>
      thesisReadings
        ? new Map(thesisReadings.map((reading) => [reading.event.id, reading]))
        : null,
    [thesisReadings],
  );

  const stanceByEventId = useMemo(() => {
    if (!thesisReadings) return undefined;
    return Object.fromEntries(
      thesisReadings.map((reading) => [reading.event.id, reading.stance]),
    ) as Record<string, PositionStance>;
  }, [thesisReadings]);

  const filtered = useMemo(() => {
    return [...events]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((e) => matchesTerms(eventHaystack(e, personMap, actorMap), needles))
      .filter((e) => selectedTypes.includes(e.type))
      .filter((e) => yearsCoveredByEvent(e).some((year) => selectedYears.includes(year)))
      .filter((e) => {
        if (selectedActor === 'all') return true;
        if (!e.actorId) return true;
        return e.actorId === selectedActor;
      })
      .filter((e) => {
        if (selectedPerson === 'all') return true;
        // Person filter scopes statements; context pins stay visible on the axis
        if (e.type !== 'statement') return true;
        return e.personId === selectedPerson;
      })
      .filter((e) => {
        if (!e.sentiment) return true;
        return selectedSentiments.includes(e.sentiment);
      })
      .filter((e) => selectedLenses.includes(lensOf(e, spec)))
      .filter((e) => {
        // A thesis scopes statements to its recorded readings; context pins
        // stay on the axis, like the person filter above.
        if (!thesisReadingsById) return true;
        if (e.type !== 'statement') return true;
        return thesisReadingsById.has(e.id);
      });
  }, [
    events,
    selectedActor,
    selectedPerson,
    selectedTypes,
    selectedYears,
    selectedSentiments,
    selectedLenses,
    needles,
    personMap,
    actorMap,
    thesisReadingsById,
    spec,
  ]);

  /**
   * Diary rows. No tone, so the sentiment filter (a filter on quoted
   * statements) does not apply: a headline cannot match a stance it lacks.
   * Each row rides its own lane and type — hiding that lane hides its rows.
   */
  const filteredSignals = useMemo(() => {
    return autoSignals.filter((signal) => {
      if (!selectedTypes.includes(signal.type ?? 'statement')) return false;
      if (!selectedLenses.includes(signal.lens ?? 'culture')) return false;
      if (!selectedYears.includes(signal.date.slice(0, 4))) return false;
      if (selectedActor !== 'all' && signal.actorId !== selectedActor) return false;
      if (selectedPerson !== 'all' && signal.personId !== selectedPerson) return false;
      if (!matchesTerms(signalHaystack(signal, personMap, actorMap), needles)) return false;
      return true;
    });
  }, [
    autoSignals,
    selectedActor,
    selectedPerson,
    selectedTypes,
    selectedYears,
    selectedLenses,
    needles,
    personMap,
    actorMap,
  ]);

  const autoFeed = useMemo(
    () => filteredSignals.map(signalToTimelineEvent),
    [filteredSignals],
  );

  const feedEvents = useMemo(
    () => [...filtered, ...autoFeed].sort((a, b) => b.date.localeCompare(a.date)),
    [filtered, autoFeed],
  );

  useEffect(() => {
    if (feedEvents.length === 0) {
      setActiveId(null);
      setScrubId(null);
      return;
    }
    if (activeId && !feedEvents.some((e) => e.id === activeId)) {
      setActiveId(null);
    }
  }, [feedEvents, activeId]);

  const activeIndex = feedEvents.findIndex((e) => e.id === activeId);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) => {
      if (prev.includes(type)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== type);
      }
      return [...prev, type];
    });
  };

  const toggleYear = (year: string) => {
    // Once the reader picks years by hand, new data must not silently re-add them.
    explicitYears.current = true;
    setSelectedYears((prev) => {
      if (prev.includes(year)) {
        if (prev.length === 1) return prev;
        return prev.filter((y) => y !== year);
      }
      return [...prev, year].sort();
    });
  };

  const toggleSentiment = (tag: string) => {
    setSelectedSentiments((prev) => {
      if (prev.includes(tag)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== tag);
      }
      return [...prev, tag];
    });
  };

  const toggleLens = (lens: string) => {
    setSelectedLenses((prev) => {
      if (prev.includes(lens)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== lens);
      }
      return lensKeys.filter((l) => prev.includes(l) || l === lens);
    });
  };

  const toggleLensCollapsed = (lens: string) => {
    setCollapsedLenses((prev) =>
      prev.includes(lens) ? prev.filter((l) => l !== lens) : [...prev, lens],
    );
  };

  const resetFilters = () => {
    setSelectedActor('all');
    setSelectedPerson('all');
    setSelectedTypes([...track.filterTypes]);
    explicitYears.current = false;
    setSelectedYears(allYears);
    setSelectedSentiments([...sentimentKeys]);
    setSelectedLenses([...lensKeys]);
    setCollapsedLenses(defaultCollapsedLenses(spec));
    setSelectedThesis('all');
  };

  /**
   * Search sits in the panel header, so the toolbar only opens the panel and
   * hands the caret over. Both panels stay mounted (desktop + mobile): focus
   * the visible field, retrying while the panel animates in.
   */
  const openSearch = () => {
    setPanelOpen(true);
    const focusField = (attempt: number) => {
      const field = [...document.querySelectorAll<HTMLInputElement>('[data-search-field]')].find(
        (el) => el.offsetParent !== null,
      );
      if (field) {
        field.select();
        return;
      }
      if (attempt < 12) requestAnimationFrame(() => focusField(attempt + 1));
    };
    requestAnimationFrame(() => focusField(0));
  };

  const typeLabel = (type: string) =>
    (t.trasparenza.types as Record<string, string>)[type] ?? type;
  const sentimentTagLabel = (tag: string) =>
    (t.trasparenza.sentiments as Record<string, string>)[tag] ?? tag;
  const stanceLabel = (stance: PositionStance) => t.trasparenza.stances[stance];

  const centerOnEvent = (id: string) => {
    setActiveId(id);
    setScrubId(null);
    setFocusEventToken((n) => n + 1);
  };

  /** A `?event=` deep link wins over the "open on today" default. */
  useEffect(() => {
    if (!pendingEvent) return;
    if (!feedEvents.some((e) => e.id === pendingEvent)) return;
    centerOnEvent(pendingEvent);
    setPendingEvent(null);
  }, [pendingEvent, feedEvents]);

  const goPrev = () => {
    if (activeIndex > 0) centerOnEvent(feedEvents[activeIndex - 1].id);
  };
  const goNext = () => {
    if (activeIndex >= 0 && activeIndex < feedEvents.length - 1) {
      centerOnEvent(feedEvents[activeIndex + 1].id);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'Escape') {
        setPanelOpen(false);
        setActiveId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, filtered]);

  const lensLabel = (lens: string) => lensAxes.get(lens)?.label?.[locale] ?? lens;

  const filterLabels = {
    lensesLabel: t.trasparenza.lensesLabel,
    allActors: t.trasparenza.allActors,
    allPeople: t.trasparenza.allPeople,
    actorsLabel: t.trasparenza.actorsLabel,
    peopleLabel: t.trasparenza.peopleLabel,
    typesLabel: t.trasparenza.typesLabel,
    yearsLabel: t.trasparenza.yearsLabel,
    sentimentLabel: t.trasparenza.sentimentLabel,
    thesesLabel: t.trasparenza.thesesLabel,
    allTheses: t.trasparenza.allTheses,
    readingKey: t.trasparenza.readingKey,
    thesisOpen: t.trasparenza.thesisOpen,
    thesisSettled: t.trasparenza.thesisSettled,
    thesisSince: t.trasparenza.thesisSince,
    eventsCount: t.trasparenza.eventsCount,
    typeLabel,
    sentimentTagLabel,
  };

  const selectEvent = (id: string) => {
    if (activeId === id) {
      setActiveId(null);
      return;
    }
    centerOnEvent(id);
    setPanelTab('feed');
    setPanelOpen(true);
  };

  const activeFilterCount =
    (selectedActor !== 'all' ? 1 : 0) +
    (selectedPerson !== 'all' ? 1 : 0) +
    (selectedTypes.length < track.filterTypes.length ? 1 : 0) +
    (selectedYears.length < allYears.length ? 1 : 0) +
    (selectedSentiments.length < sentimentKeys.length ? 1 : 0) +
    (selectedLenses.length < lensKeys.length ? 1 : 0) +
    (selectedThesis !== 'all' ? 1 : 0);

  /** Verified quotes: the only pins that carry a tone tag. */
  const moodEvents = useMemo(
    () => filtered.filter((e) => Boolean(e.sentiment)),
    [filtered],
  );

  const laneLabels = useMemo(
    () => ({
      todayLabel: t.trasparenza.todayLabel,
      hint: t.trasparenza.lanesHint,
      volume: t.trasparenza.activity,
      volumeHint: t.trasparenza.activityHint,
      volumeCount: t.trasparenza.activityCount,
      autoLabel: t.trasparenza.autoLabel,
      sentiment: t.trasparenza.moodTitle,
      sentimentBlurb: t.trasparenza.moodBlurb,
      sentimentHint: t.trasparenza.moodHint,
      fear: t.trasparenza.moodFear,
      enthusiasm: t.trasparenza.moodEnthusiasm,
      moodNeutral: t.trasparenza.moodNeutral,
      market: t.trasparenza.market,
      marketBlurb: t.trasparenza.marketBlurb,
      marketHint: t.trasparenza.marketHint,
      marketSource: t.trasparenza.marketSource,
      marketClose: t.trasparenza.marketClose,
      collapseLane: t.trasparenza.laneCollapse,
      expandLane: t.trasparenza.laneExpand,
    }),
    [t],
  );

  /**
   * The right panel carries both sections. Two separate panels duplicated the
   * same entry points in the toolbar and let the same filter live in two places.
   */
  const renderPanel = (className: string) => (
    <div className={`flex h-full min-h-0 flex-col ${className}`}>
      <div className="shrink-0 border-b border-border/50">
        <div className="flex items-center gap-2 px-3 pb-1.5 pt-2">
          <div
            role="tablist"
            aria-label={`${t.trasparenza.filterBy} · ${t.trasparenza.feedTitle}`}
            className="inline-flex h-9 shrink-0 items-center rounded-md border border-border/50 p-0.5"
          >
            {(['filters', 'feed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={panelTab === tab}
                onClick={() => setPanelTab(tab)}
                className={`inline-flex h-full items-center gap-1.5 rounded px-2.5 text-[13px] font-medium transition-colors ${
                  panelTab === tab
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'filters' ? t.trasparenza.filterBy : t.trasparenza.feedTitle}
                {tab === 'filters' && activeFilterCount > 0 && (
                  <span
                    className={cn(
                      'inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold',
                      panelTab === 'filters'
                        ? 'bg-background/25 text-background'
                        : 'bg-mark text-background',
                    )}
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1">
            {panelTab === 'filters' && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-8 items-center gap-1 rounded-md px-1.5 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" />
                {t.trasparenza.resetFilters}
              </button>
            )}

            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label={t.trasparenza.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Global search: trims the lanes and the list alike, hence the shared header. */}
        <div className="px-3 pb-2">
          <div className="relative" title={t.trasparenza.searchHint}>
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70"
              aria-hidden
            />
            <input
              data-search-field
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                /* Results live in the chronology: never type into a dead end. */
                if (panelTab === 'filters') setPanelTab('feed');
              }}
              placeholder={t.trasparenza.searchPlaceholder}
              aria-label={t.trasparenza.searchLabel}
              className="h-9 w-full rounded-md border border-border/50 bg-background pl-8 pr-8 text-[13px] text-foreground outline-none transition-colors placeholder:text-faint-foreground focus:border-foreground/25 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.trasparenza.searchClear}
                className="absolute right-2 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {panelTab === 'filters' ? (
        <FilterSidebar
          locale={locale}
          actors={spec.actors}
          people={filterPeople}
          years={allYears}
          filterTypes={track.filterTypes}
          showSentiment={track.showSentiment}
          selectedActor={selectedActor}
          selectedPerson={selectedPerson}
          selectedTypes={selectedTypes}
          selectedYears={selectedYears}
          selectedSentiments={selectedSentiments}
          allSentimentTags={sentimentKeys}
          selectedLenses={selectedLenses}
          eventCount={feedEvents.length}
          disclaimer={track.disclaimer[locale]}
          labels={filterLabels}
          onActorChange={setSelectedActor}
          onPersonChange={setSelectedPerson}
          onToggleType={toggleType}
          onToggleYear={toggleYear}
          onToggleSentiment={toggleSentiment}
          onToggleLens={toggleLens}
          theses={theses}
          selectedThesis={selectedThesis}
          onThesisChange={setSelectedThesis}
          className="min-h-0 flex-1"
        />
      ) : (
        <TimelineFeed
          events={feedEvents}
          locale={locale}
          people={personMap}
          actors={actorMap}
          activeId={activeId}
          onSelect={selectEvent}
          onScrub={handleScrub}
          sentimentLabel={sentimentTagLabel}
          typeLabel={typeLabel}
          lensLabel={lensLabel}
          sentimentNote={t.trasparenza.sentimentNote}
          autoNote={t.trasparenza.autoNote}
          autoLabel={t.trasparenza.autoLabel}
          sourceLabel={t.trasparenza.source}
          permalinkLabel={t.trasparenza.permalink}
          permalinkHint={t.trasparenza.permalinkHint}
          eventBase={eventBase}
          todayLabel={t.trasparenza.todayLabel}
          yesterdayLabel={t.trasparenza.yesterdayLabel}
          countLabel={t.trasparenza.eventsCount}
          emptyLabel={t.trasparenza.empty}
          className="min-h-0 flex-1"
        />
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,oklch(0.48_0.17_25/_0.07),transparent_48%),radial-gradient(ellipse_at_88%_15%,oklch(0.32_0.04_255/_0.05),transparent_42%)]"
      />

      <section id="timeline" className="relative min-h-0 min-w-0 flex-1">
        <div className="absolute inset-0">
          <LaneTimeline
            ref={timelineRef}
            /* Same set as the volume band: verified pins and diary headlines
               alike, so the band mirrors exactly what the lanes draw. */
            events={feedEvents}
            people={personMap}
            actors={actorMap}
            locale={locale}
            activeId={activeId}
            collapsedLenses={collapsedLenses}
            onToggleLensCollapsed={toggleLensCollapsed}
            scrubId={scrubId}
            scrubRef={scrubRef}
            onSelect={selectEvent}
            emptyLabel={t.trasparenza.empty}
            labels={laneLabels}
            typeLabel={typeLabel}
            sentimentLabel={sentimentTagLabel}
            lensLabel={lensLabel}
            stanceByEventId={stanceByEventId}
            stanceLabel={stanceLabel}
            volumeEvents={feedEvents}
            moodEvents={moodEvents}
            marketSeries={market}
            focusPresent
            presentFocusToken={presentFocusToken}
            focusEventToken={focusEventToken}
            zoom={zoom}
            onZoomChange={setZoom}
            textScale={TEXT_LEVELS[textIndex]}
          />

          <div
            className="pointer-events-none absolute inset-x-0 z-30 px-2.5 sm:px-4"
            style={{ top: CHROME_TOP }}
          >
            <div className="pointer-events-auto ml-auto flex items-center gap-1">
              {/* Type stepper: − / A (click to reset) / +. Scoped to the chart,
                  so the lanes re-lay themselves out while the page keeps its size. */}
              <div className="mr-1 flex items-center rounded-md border border-border/50 bg-background/80">
                <button
                  type="button"
                  onClick={() => setTextIndex((i) => Math.max(0, i - 1))}
                  disabled={textIndex <= 0}
                  className={`${SCALE_BTN} rounded-l-md`}
                  aria-label={t.trasparenza.textSmaller}
                  title={t.trasparenza.textSmaller}
                >
                  <span className="text-[10px] font-semibold leading-none">A</span>
                  <span className="text-[8px] leading-none">−</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTextIndex(DEFAULT_TEXT_INDEX)}
                  disabled={textIndex === DEFAULT_TEXT_INDEX}
                  className={SCALE_CHIP}
                  aria-label={t.trasparenza.textReset}
                  title={t.trasparenza.textReset}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setTextIndex((i) => Math.min(TEXT_LEVELS.length - 1, i + 1))}
                  disabled={textIndex >= TEXT_LEVELS.length - 1}
                  className={`${SCALE_BTN} rounded-r-md`}
                  aria-label={t.trasparenza.textLarger}
                  title={t.trasparenza.textLarger}
                >
                  <span className="text-[13px] font-semibold leading-none">A</span>
                  <span className="text-[8px] leading-none">+</span>
                </button>
              </div>

              {/* Density stepper: − / level (click to reset) / +. The chart does
                  the anchoring, so these only ask it to move one step. */}
              <div className="mr-1 flex items-center rounded-md border border-border/50 bg-background/80">
                <button
                  type="button"
                  onClick={() => timelineRef.current?.zoomOut()}
                  disabled={zoom <= ZOOM_LEVELS[0]}
                  className={`${SCALE_BTN} rounded-l-md`}
                  aria-label={t.trasparenza.zoomOut}
                  title={t.trasparenza.zoomOut}
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => timelineRef.current?.resetZoom()}
                  disabled={zoom === ZOOM_LEVELS[0]}
                  className={SCALE_CHIP}
                  aria-label={t.trasparenza.zoomReset}
                  title={t.trasparenza.zoomReset}
                >
                  {zoom}×
                </button>
                <button
                  type="button"
                  onClick={() => timelineRef.current?.zoomIn()}
                  disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
                  className={`${SCALE_BTN} rounded-r-md`}
                  aria-label={t.trasparenza.zoomIn}
                  title={t.trasparenza.zoomIn}
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={openSearch}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground/80 transition-colors hover:bg-background/70 hover:text-foreground"
                aria-label={t.trasparenza.searchLabel}
                title={t.trasparenza.searchHint}
              >
                <Search className="h-4 w-4" />
                {query && (
                  <span
                    aria-hidden
                    className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-mark"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  setScrubId(null);
                  setPresentFocusToken((n) => n + 1);
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground/80 transition-colors hover:bg-background/70 hover:text-foreground"
                aria-label={t.trasparenza.jumpToToday}
                title={t.trasparenza.jumpToToday}
              >
                <Calendar className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setPanelOpen((o) => !o)}
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-md border px-2.5 text-[13px] font-medium transition-colors',
                  panelOpen
                    ? 'border-foreground/20 bg-foreground text-background'
                    : 'border-border/50 bg-background/80 text-muted-foreground hover:bg-background hover:text-foreground',
                )}
                aria-expanded={panelOpen}
                aria-label={`${t.trasparenza.filterBy} · ${t.trasparenza.feedTitle}`}
                title={`${t.trasparenza.filterBy} · ${t.trasparenza.feedTitle}`}
              >
                <PanelRight className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {panelTab === 'filters' ? t.trasparenza.filterBy : t.trasparenza.feedTitle}
                </span>
                {activeFilterCount > 0 && (
                  <span
                    className={cn(
                      'inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold',
                      panelOpen ? 'bg-background/25 text-background' : 'bg-mark text-background',
                    )}
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* Dossier panel — docked on desktop, full screen below it */}
      <AnimatePresence initial={false}>
        {panelOpen && (
          <motion.aside
            key="desktop-panel"
            className="relative z-20 hidden h-full shrink-0 overflow-hidden border-l border-border/50 bg-background/95 pt-[var(--nav-clearance)] backdrop-blur-xl lg:flex"
            initial={{ width: 0, opacity: 0.6 }}
            animate={{ width: 380, opacity: 1 }}
            exit={{ width: 0, opacity: 0.6 }}
            transition={{ type: 'spring', bounce: 0.05, duration: 0.38 }}
          >
            <div className="flex h-full w-[min(100vw,380px)] min-w-[min(100vw,380px)] flex-col">
              {renderPanel('flex-1')}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panelOpen && (
          <motion.div
            key="mobile-panel"
            className="absolute inset-x-0 bottom-0 top-[var(--nav-clearance)] z-40 flex flex-col bg-background lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0.08, duration: 0.35 }}
          >
            {renderPanel('flex-1')}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
