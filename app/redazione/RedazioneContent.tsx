'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Archive,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Radio,
  RefreshCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useT } from '@/lib/i18n/useT';
import { localIsoDate } from '@/lib/dates';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import type { EventType, LocaleText, SentimentTag } from '@/lib/data/trasparenza';
import type {
  AutoSignal,
  CreatedEvent,
  CuratedPin,
  RedactionSpec,
  SentimentCandidate,
} from '@/lib/pipeline/types';
import { SignalDesk } from '@/app/redazione/SignalDesk';
import { cn } from '@/lib/utils';

type Counts = {
  pending: number;
  approved: number;
  published: number;
  rejected: number;
  signals?: number;
  manual?: number;
};

type Desk = 'queue' | 'auto' | 'live' | 'rejected';

/** Il registro come lo vede il selettore: slug e nome, nient'altro. */
type TimelineChoice = { slug: string; name: LocaleText };

type CuratedDraft = {
  date?: string;
  duration?: boolean;
  endDate?: string;
  title?: LocaleText;
  summary?: LocaleText;
  quote?: LocaleText;
  sourceLabel?: LocaleText;
  sourceUrl?: string;
  sentiment?: SentimentTag | '';
  personId?: string;
  actorId?: string;
  lens?: string;
  type?: EventType;
  amountEur?: number;
};

/** Everything the hand-written pin form edits, in flat strings. */
type ManualDraft = {
  id?: string;
  date: string;
  duration: boolean;
  endDate: string;
  /** Chiave di corsia dichiarata dallo spec della timeline attiva. */
  lens: string;
  type: EventType;
  titleIt: string;
  titleEn: string;
  summaryIt: string;
  summaryEn: string;
  detailIt: string;
  detailEn: string;
  quoteIt: string;
  quoteEn: string;
  sentiment: SentimentTag | '';
  personId: string;
  actorId: string;
  amountEur: string;
  sourceLabelIt: string;
  sourceLabelEn: string;
  sourceUrl: string;
};

type QueueRow = {
  kind: 'pipeline';
  id: string;
  date: string;
  candidate: SentimentCandidate;
};

type TimelineRow =
  | QueueRow
  | { kind: 'curated'; id: string; date: string; pin: CuratedPin }
  | { kind: 'manual'; id: string; date: string; event: CreatedEvent };

const PRESENT_PIN_ID = 'e-2026-09-today';

const fieldClass =
  'border-input w-full rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]';

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return localIsoDate(d);
}

/** L'etichetta di una corsia è quella che lo spec dichiara, non un'unione. */
function lensLabel(spec: RedactionSpec, key: string, locale: 'it' | 'en'): string {
  return spec.lenses.find((axis) => axis.key === key)?.label[locale] ?? key;
}

/** Le forme note hanno un'etichetta i18n; una forma nuova ripiega sulla chiave. */
function typeLabel(types: Record<EventType, string>, key: string): string {
  return (types as Record<string, string>)[key] ?? key;
}

function sentimentLabel(sentiments: Record<SentimentTag, string>, key: string): string {
  return (sentiments as Record<string, string>)[key] ?? key;
}

function emptyManualDraft(spec: RedactionSpec): ManualDraft {
  return {
    date: localIsoDate(),
    duration: false,
    endDate: '',
    lens: spec.lenses[0]?.key ?? '',
    type: (spec.eventTypes[0] as EventType | undefined) ?? 'milestone',
    titleIt: '',
    titleEn: '',
    summaryIt: '',
    summaryEn: '',
    detailIt: '',
    detailEn: '',
    quoteIt: '',
    quoteEn: '',
    sentiment: '',
    personId: '',
    actorId: '',
    amountEur: '',
    sourceLabelIt: '',
    sourceLabelEn: '',
    sourceUrl: '',
  };
}

function draftFromEvent(e: CreatedEvent): ManualDraft {
  return {
    id: e.id,
    date: e.date,
    duration: e.duration !== undefined,
    endDate: e.duration?.endDate ?? '',
    lens: e.lens,
    type: e.type,
    titleIt: e.title.it,
    titleEn: e.title.en,
    summaryIt: e.summary.it,
    summaryEn: e.summary.en,
    detailIt: e.detail?.it ?? '',
    detailEn: e.detail?.en ?? '',
    quoteIt: e.quote?.it ?? '',
    quoteEn: e.quote?.en ?? '',
    sentiment: e.sentiment ?? '',
    personId: e.personId ?? '',
    actorId: e.actorId ?? '',
    amountEur: e.amountEur ? String(e.amountEur) : '',
    sourceLabelIt: e.sourceLabel.it,
    sourceLabelEn: e.sourceLabel.en,
    sourceUrl: e.sourceUrl,
  };
}

function groupByDay<T extends { date: string }>(rows: T[]): { date: string; items: T[] }[] {
  const map = new Map<string, T[]>();
  for (const row of rows) {
    const key = row.date.slice(0, 10) || 'undated';
    const list = map.get(key) ?? [];
    list.push(row);
    map.set(key, list);
  }
  return [...map.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, items]) => ({ date, items }));
}

export default function RedazioneContent() {
  const t = useT();
  const locale = useAppStore((s) => s.locale) as 'it' | 'en';
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [discovering, setDiscovering] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [timelines, setTimelines] = useState<TimelineChoice[]>([]);
  const [slug, setSlug] = useState('');
  const [spec, setSpec] = useState<RedactionSpec | null>(null);
  const [candidates, setCandidates] = useState<SentimentCandidate[]>([]);
  const [signals, setSignals] = useState<AutoSignal[]>([]);
  const [curated, setCurated] = useState<CuratedPin[]>([]);
  const [manual, setManual] = useState<CreatedEvent[]>([]);
  const [manualDraft, setManualDraft] = useState<ManualDraft | null>(null);
  const [manualSaving, setManualSaving] = useState(false);
  const [confirmManualDelete, setConfirmManualDelete] = useState(false);
  const [counts, setCounts] = useState<Counts | null>(null);
  const [filter, setFilter] = useState<Desk>('queue');
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Partial<SentimentCandidate>>>({});
  const [curatedDrafts, setCuratedDrafts] = useState<Record<string, CuratedDraft>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [deskSearch, setDeskSearch] = useState('');
  const manualDialogRef = useRef<HTMLDialogElement>(null);
  const timelineRequest = useRef(0);

  useEffect(() => {
    const dialog = manualDialogRef.current;
    if (!dialog) return;

    if (manualDraft && !dialog.open) dialog.showModal();
    else if (!manualDraft && dialog.open) dialog.close();
  }, [manualDraft]);

  const today = localIsoDate();
  const yesterday = yesterdayIso();
  const loadData = useCallback(
    async (timelineSlug: string, requestId?: number) => {
      setLoading(true);
      setMessage(null);
      try {
        const res = await fetch(
          `/api/pipeline/candidates?timeline=${encodeURIComponent(timelineSlug)}`,
        );
        if (res.status === 401 || res.status === 503) {
          setAuthed(false);
          return;
        }
        if (!res.ok) throw new Error('load_failed');
        const data = (await res.json()) as {
          candidates: SentimentCandidate[];
          signals?: AutoSignal[];
          curated?: CuratedPin[];
          manual?: CreatedEvent[];
          counts: Counts;
        };
        if (requestId !== undefined && timelineRequest.current !== requestId) return;
        setCandidates(data.candidates);
        setSignals(data.signals ?? []);
        setCurated(data.curated ?? []);
        setManual(data.manual ?? []);
        setCounts(data.counts);
        setAuthed(true);
      } catch {
        if (requestId !== undefined && timelineRequest.current !== requestId) return;
        setMessage(t.redazione.loadError);
        setAuthed(false);
      } finally {
        if (requestId === undefined || timelineRequest.current === requestId) setLoading(false);
      }
    },
    [t.redazione.loadError],
  );

  /** Il registro e i menù di una timeline. Senza slug risponde per la flagship. */
  const loadRedaction = useCallback(async (timelineSlug?: string, requestId?: number): Promise<RedactionSpec | null> => {
    const query = timelineSlug ? `?timeline=${encodeURIComponent(timelineSlug)}` : '';
    const res = await fetch(`/api/pipeline/redaction${query}`);
    if (res.status === 401 || res.status === 503) {
      setAuthed(false);
      return null;
    }
    if (!res.ok) throw new Error('redaction_failed');
    const data = (await res.json()) as { timelines: TimelineChoice[]; spec: RedactionSpec };
    if (requestId !== undefined && timelineRequest.current !== requestId) return null;
    setTimelines(data.timelines);
    setSpec(data.spec);
    setSlug(data.spec.slug);
    return data.spec;
  }, []);

  const bootstrap = useCallback(async () => {
    try {
      const active = await loadRedaction();
      if (!active) return;
      await loadData(active.slug);
    } catch {
      setMessage(t.redazione.loadError);
      setAuthed(false);
    }
  }, [loadRedaction, loadData, t.redazione.loadError]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(false);
    const res = await fetch('/api/pipeline/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError(true);
      return;
    }
    setPassword('');
    await bootstrap();
  };

  const logout = async () => {
    await fetch('/api/pipeline/auth', { method: 'DELETE' });
    setAuthed(false);
    setCandidates([]);
    setSignals([]);
    setCurated([]);
    setManual([]);
    setManualDraft(null);
    setSelected([]);
  };

  /** Cambio timeline: si azzerano le bozze e si rileggono menù e pin. */
  const switchTimeline = async (next: string) => {
    if (next === slug) return;
    const requestId = ++timelineRequest.current;
    setSlug(next);
    setLoading(true);
    setMessage(null);
    setManualDraft(null);
    setConfirmManualDelete(false);
    setConfirmDelete(false);
    setDrafts({});
    setCuratedDrafts({});
    setSelected([]);
    setExpandedId(null);
    setOpenDays({});
    setDeskSearch('');
    try {
      const active = await loadRedaction(next, requestId);
      if (!active || timelineRequest.current !== requestId) return;
      setFilter(active.flagship ? 'queue' : 'auto');
      await loadData(active.slug, requestId);
    } catch {
      setMessage(t.redazione.loadError);
    }
  };

  const runDiscover = async () => {
    setDiscovering(true);
    setMessage(null);
    try {
      const res = await fetch('/api/pipeline/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ timeline: slug }),
      });
      if (!res.ok) throw new Error('discover_failed');
      const data = (await res.json()) as {
        added: number;
        signalsAdded?: number;
        matchedItems?: number;
        rejectedBySource?: number;
        rejectedOffTopic?: number;
        unassignedItems?: number;
      };
      const done = t.redazione.discoverDone
        .replace('{n}', String(data.added))
        .replace('{s}', String(data.signalsAdded ?? 0));
      const stats = t.redazione.discoverStats
        .replace('{m}', String(data.matchedItems ?? 0))
        .replace('{r}', String(data.rejectedBySource ?? 0))
        .replace('{o}', String(data.rejectedOffTopic ?? 0))
        .replace('{u}', String(data.unassignedItems ?? 0));
      setMessage(`${done} ${stats}`);
      await loadData(slug);
    } catch {
      setMessage(t.redazione.discoverError);
    } finally {
      setDiscovering(false);
    }
  };

  const patch = async (id: string, status?: SentimentCandidate['status']) => {
    const draft = drafts[id] || {};
    const current = candidates.find((c) => c.id === id);
    const quote = draft.quote ?? current?.quote;
    const nextStatus = status ?? current?.status;
    if (nextStatus === 'published' || nextStatus === 'approved') {
      if (!(draft.lens ?? current?.lens)) {
        setMessage(t.redazione.laneRequired);
        return;
      }
      const nextSentiment = draft.suggestedSentiment ?? current?.suggestedSentiment;
      if (nextSentiment && !quote?.en?.trim()) {
        setMessage(t.redazione.quoteRequired);
        return;
      }
    }

    setMessage(null);
    setSavingId(id);
    const res = await fetch('/api/pipeline/candidates', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        timeline: slug,
        status,
        quote,
        title: draft.title ?? current?.title,
        summary: draft.summary ?? current?.summary,
        suggestedSentiment: draft.suggestedSentiment ?? current?.suggestedSentiment,
        date: draft.date ?? current?.date,
        personId: draft.personId ?? current?.personId,
        actorId: draft.actorId ?? current?.actorId,
        lens: draft.lens ?? current?.lens,
        type: draft.type ?? current?.type,
      }),
    });
    setSavingId(null);

    if (!res.ok) {
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      setMessage(
        payload?.error === 'quote_required'
          ? t.redazione.quoteRequired
          : payload?.error === 'lane_required'
            ? t.redazione.laneRequired
            : t.redazione.saveError,
      );
      return;
    }

    setDrafts((d) => {
      const next = { ...d };
      delete next[id];
      return next;
    });
    setMessage(t.redazione.saved);
    await loadData(slug);
  };

  const saveCurated = async (id: string, hidden?: boolean) => {
    const pin = curated.find((item) => item.event.id === id);
    if (!pin) return;
    const draft = curatedDrafts[id] || {};
    const event = pin.event;
    const startDate = draft.date ?? event.date;
    const isDuration = draft.duration ?? (event.duration !== undefined);
    const endDate = isDuration ? (draft.endDate ?? event.duration?.endDate ?? '') : '';
    if (endDate && endDate < startDate) {
      setMessage(t.redazione.durationDateError);
      return;
    }
    const sourceUrl = draft.sourceUrl ?? event.sourceUrl;
    if (!/^https?:\/\/\S+$/i.test(sourceUrl.trim())) {
      setMessage(t.redazione.sourceRequired);
      return;
    }

    setMessage(null);
    setSavingId(id);
    const res = await fetch('/api/pipeline/events', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        timeline: slug,
        hidden,
        date: startDate,
        duration: isDuration,
        endDate: endDate || null,
        title: draft.title ?? event.title,
        summary: draft.summary ?? event.summary,
        quote: draft.quote ?? event.quote ?? null,
        sourceLabel: draft.sourceLabel ?? event.sourceLabel,
        sourceUrl: sourceUrl.trim(),
        sentiment: (draft.sentiment ?? event.sentiment ?? '') || null,
        personId: draft.personId ?? event.personId ?? '',
        actorId: draft.actorId ?? event.actorId ?? '',
        lens: draft.lens ?? event.lens,
        type: draft.type ?? event.type,
        amountEur: draft.amountEur,
      }),
    });
    setSavingId(null);

    if (!res.ok) {
      setMessage(t.redazione.saveError);
      return;
    }

    setCuratedDrafts((d) => {
      const next = { ...d };
      delete next[id];
      return next;
    });
    setMessage(t.redazione.saved);
    await loadData(slug);
  };

  const saveManual = async () => {
    if (!manualDraft) return;
    const draft = manualDraft;
    if (!/^https?:\/\/\S+$/i.test(draft.sourceUrl.trim())) {
      setMessage(t.redazione.sourceRequired);
      return;
    }
    if (!draft.titleIt.trim() || !draft.summaryIt.trim()) {
      setMessage(t.redazione.requiredFields);
      return;
    }
    if (draft.sentiment && !draft.quoteIt.trim() && !draft.quoteEn.trim()) {
      setMessage(t.redazione.sentimentNeedsQuote);
      return;
    }
    if (draft.duration && draft.endDate && draft.endDate < draft.date) {
      setMessage(t.redazione.durationDateError);
      return;
    }

    setMessage(null);
    setManualSaving(true);
    const res = await fetch('/api/pipeline/events', {
      method: draft.id ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: draft.id,
        timeline: slug,
        date: draft.date,
        duration: draft.duration,
        endDate: draft.duration ? (draft.endDate || null) : null,
        lens: draft.lens,
        type: draft.type,
        title: { it: draft.titleIt, en: draft.titleEn },
        summary: { it: draft.summaryIt, en: draft.summaryEn },
        detail: { it: draft.detailIt, en: draft.detailEn },
        quote: { it: draft.quoteIt, en: draft.quoteEn },
        sentiment: draft.sentiment || null,
        personId: draft.personId,
        actorId: draft.actorId,
        amountEur: draft.amountEur,
        sourceLabel: { it: draft.sourceLabelIt, en: draft.sourceLabelEn },
        sourceUrl: draft.sourceUrl.trim(),
      }),
    });
    setManualSaving(false);

    if (!res.ok) {
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      const code = payload?.error;
      setMessage(
        code === 'duplicate_source'
          ? t.redazione.duplicateSource
          : code === 'sentiment_needs_quote'
            ? t.redazione.sentimentNeedsQuote
            : draft.id
              ? t.redazione.saveError
              : t.redazione.createError,
      );
      return;
    }

    setManualDraft(null);
    setMessage(t.redazione.saved);
    await loadData(slug);
  };

  const deleteManual = async (id: string) => {
    if (!confirmManualDelete) {
      setConfirmManualDelete(true);
      return;
    }
    setManualSaving(true);
    setMessage(null);
    const res = await fetch('/api/pipeline/events', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, timeline: slug }),
    });
    setManualSaving(false);
    setConfirmManualDelete(false);
    if (!res.ok) {
      setMessage(t.redazione.saveError);
      return;
    }
    setManualDraft((current) => (current?.id === id ? null : current));
    setMessage(t.redazione.deletedPin);
    await loadData(slug);
  };

  const bulkReject = async () => {
    if (selected.length === 0) return;
    setBulkBusy(true);
    setMessage(null);
    const res = await fetch('/api/pipeline/candidates', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: selected, timeline: slug, status: 'rejected' }),
    });
    setBulkBusy(false);
    if (!res.ok) {
      setMessage(t.redazione.saveError);
      return;
    }
    const n = selected.length;
    setSelected([]);
    setConfirmDelete(false);
    setMessage(t.redazione.rejectedBulk.replace('{n}', String(n)));
    await loadData(slug);
  };

  const bulkDelete = async () => {
    if (selected.length === 0) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setBulkBusy(true);
    setMessage(null);
    const res = await fetch('/api/pipeline/candidates', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: selected, timeline: slug }),
    });
    setBulkBusy(false);
    if (!res.ok) {
      setMessage(t.redazione.saveError);
      return;
    }
    const n = selected.length;
    setSelected([]);
    setConfirmDelete(false);
    setMessage(t.redazione.deleted.replace('{n}', String(n)));
    await loadData(slug);
  };

  const visible = useMemo(() => {
    if (filter === 'queue') {
      return candidates.filter((c) => c.status === 'pending' || c.status === 'approved');
    }
    if (filter === 'rejected') {
      return candidates.filter((c) => c.status === 'rejected');
    }
    return [];
  }, [candidates, filter]);

  const timelineRows = useMemo((): TimelineRow[] => {
    const published: TimelineRow[] = candidates
      .filter((c) => c.status === 'published')
      .map((candidate) => ({
        kind: 'pipeline' as const,
        id: candidate.id,
        date: drafts[candidate.id]?.date ?? candidate.date,
        candidate,
      }));
    const curatedRows: TimelineRow[] = curated.map((pin) => ({
      kind: 'curated' as const,
      id: pin.event.id,
      date: curatedDrafts[pin.event.id]?.date ?? pin.event.date,
      pin,
    }));
    const manualRows: TimelineRow[] = manual.map((event) => ({
      kind: 'manual' as const,
      id: event.id,
      date: event.date,
      event,
    }));
    return [...curatedRows, ...manualRows, ...published].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  }, [candidates, curated, manual, drafts, curatedDrafts]);

  const rows: TimelineRow[] = useMemo(() => {
    if (filter === 'live') return timelineRows;
    if (filter === 'auto') return [];
    return visible.map((candidate) => ({
      kind: 'pipeline' as const,
      id: candidate.id,
      date: drafts[candidate.id]?.date ?? candidate.date,
      candidate,
    }));
  }, [filter, timelineRows, visible, drafts]);

  const grouped = useMemo(() => {
    const needle = deskSearch.trim().toLocaleLowerCase(locale);
    if (!needle) return groupByDay(rows);
    const matches = (text: unknown) =>
      typeof text === 'string' && text.toLocaleLowerCase(locale).includes(needle);
    const filtered = rows.filter((row) => {
      if (row.kind === 'pipeline') {
        const c = row.candidate;
        return [c.title.it, c.title.en, c.summary.it, c.summary.en, c.rawTitle, c.rawSnippet, c.sourceUrl]
          .some(matches);
      }
      if (row.kind === 'manual') {
        const e = row.event;
        return [e.title.it, e.title.en, e.summary.it, e.summary.en, e.sourceUrl]
          .some(matches);
      }
      const e = row.pin.event;
      return [e.title.it, e.title.en, e.summary.it, e.summary.en, e.sourceUrl]
        .some(matches);
    });
    return groupByDay(filtered);
  }, [rows, deskSearch, locale]);

  const dayIsOpen = (date: string) => {
    if (openDays[date] !== undefined) return openDays[date];
    return date === today || date === yesterday;
  };

  const toggleDayOpen = (date: string) => {
    setOpenDays((prev) => ({ ...prev, [date]: !dayIsOpen(date) }));
  };

  const dayLabel = (date: string) => {
    if (date === today) return t.redazione.today;
    if (date === yesterday) return t.redazione.yesterday;
    const [y, m, d] = date.split('-').map(Number);
    if (!y || !m || !d) return date;
    return new Intl.DateTimeFormat(locale === 'it' ? 'it-IT' : 'en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: date.slice(0, 4) !== today.slice(0, 4) ? 'numeric' : undefined,
    }).format(new Date(y, m - 1, d));
  };

  const toggleSelected = (id: string) => {
    setConfirmDelete(false);
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const toggleDay = (ids: string[]) => {
    setConfirmDelete(false);
    setSelected((current) => {
      const allOn = ids.every((id) => current.includes(id));
      if (allOn) return current.filter((id) => !ids.includes(id));
      return [...new Set([...current, ...ids])];
    });
  };

  const setFilterAndClear = (key: Desk) => {
    setFilter(key);
    setSelected([]);
    setConfirmDelete(false);
    setExpandedId(null);
    setOpenDays({});
    setDeskSearch('');
  };

  const queueCount = counts
    ? counts.pending + counts.approved
    : candidates.filter((c) => c.status === 'pending' || c.status === 'approved').length;
  const liveCount = counts
    ? counts.published + curated.length + manual.length
    : candidates.filter((c) => c.status === 'published').length + curated.length + manual.length;
  const rejectedCount = counts?.rejected ?? candidates.filter((c) => c.status === 'rejected').length;
  const signalsCount = counts?.signals ?? signals.length;

  if (authed === null) {
    return (
      <div className="flex flex-1 items-center justify-center pb-24 pt-[calc(var(--nav-clearance)+4rem)] text-sm text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        {t.redazione.loading}
      </div>
    );
  }

  if (!authed) {
    return (
      <section className="mx-auto max-w-md px-4 pb-20 pt-[calc(var(--nav-clearance)+3rem)] sm:px-6">
        <h1 className="font-serif text-3xl font-bold tracking-tight">{t.redazione.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{t.redazione.loginHint}</p>
        <form onSubmit={login} className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pipeline-password">{t.redazione.password}</Label>
            <Input
              id="pipeline-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {loginError && (
            <p className="text-sm text-destructive" role="alert">
              {t.redazione.loginError}
            </p>
          )}
          <Button type="submit" className="w-full">
            {t.redazione.enter}
          </Button>
        </form>
      </section>
    );
  }

  if (!spec) {
    return (
      <div className="flex flex-1 items-center justify-center pb-24 pt-[calc(var(--nav-clearance)+4rem)] text-sm text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        {t.redazione.loading}
      </div>
    );
  }

  return (
    <div className={cn('min-h-[calc(100vh-var(--nav-clearance))] w-full pb-12 pt-[calc(var(--nav-clearance)+1.25rem)]', selected.length > 0 && 'pb-28')}>
      <div className="mx-4 flex flex-wrap items-start justify-between gap-4 border-b border-border/50 pb-5 sm:mx-6 lg:mx-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mark/80">
            {t.redazione.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight">
            {t.redazione.title}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            {t.redazione.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            onClick={() => {
              setMessage(null);
              setConfirmManualDelete(false);
              setManualDraft(emptyManualDraft(spec));
            }}
          >
            <Plus className="h-4 w-4" />
            {t.redazione.newPin}
          </Button>
          <Button type="button" variant="ghost" onClick={() => void logout()}>
            <LogOut className="h-4 w-4" />
            {t.redazione.logout}
          </Button>
        </div>
      </div>

      <dialog
        ref={manualDialogRef}
        aria-labelledby="manual-form-title"
        onCancel={(event) => {
          event.preventDefault();
          setManualDraft(null);
          setConfirmManualDelete(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setManualDraft(null);
            setConfirmManualDelete(false);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-0 text-foreground backdrop:bg-black/60"
      >
        {manualDraft && (
          <div className="flex min-h-full items-start justify-center p-3 pt-[calc(var(--nav-clearance)+0.75rem)] sm:p-8">
            <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
              <ManualForm
                draft={manualDraft}
                spec={spec}
                locale={locale}
                saving={manualSaving}
                confirmDelete={confirmManualDelete}
                onChange={(next) => setManualDraft((current) => ({ ...current!, ...next }))}
                onSave={() => void saveManual()}
                onCancel={() => {
                  setManualDraft(null);
                  setConfirmManualDelete(false);
                }}
                onDelete={(id) => void deleteManual(id)}
              />
            </div>
          </div>
        )}
      </dialog>

      <div className="grid items-start lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="border-b border-border/50 px-4 py-5 sm:px-6 lg:sticky lg:top-[var(--nav-clearance)] lg:min-h-[calc(100vh-var(--nav-clearance))] lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
          {timelines.length > 1 && (
            <div className="rounded-xl border border-border/60 bg-card/30 p-3">
              <Label
                htmlFor="redazione-timeline"
                className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                {t.redazione.timelineLabel}
              </Label>
              <select
                id="redazione-timeline"
                value={slug}
                onChange={(e) => void switchTimeline(e.target.value)}
                className="mt-2 h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {timelines.map((timeline) => (
                  <option key={timeline.slug} value={timeline.slug}>{timeline.name[locale]}</option>
                ))}
              </select>
            </div>
          )}

          <nav className="mt-3 space-y-1" aria-label={t.redazione.desksLabel}>
            {([
              { key: 'queue' as const, label: t.redazione.desks.queue, count: queueCount, Icon: Inbox },
              { key: 'auto' as const, label: t.redazione.desks.auto, count: signalsCount, Icon: Radio },
              { key: 'live' as const, label: t.redazione.desks.live, count: liveCount, Icon: Eye },
              { key: 'rejected' as const, label: t.redazione.desks.rejected, count: rejectedCount, Icon: Archive },
            ] as const).map((desk) => {
              const active = filter === desk.key;
              return (
                <button
                  key={desk.key}
                  type="button"
                  onClick={() => setFilterAndClear(desk.key)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                    active
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                  )}
                >
                  <desk.Icon className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate font-medium">{desk.label}</span>
                  <span className={cn('font-mono text-[11px]', active ? 'text-background/70' : 'text-muted-foreground')}>
                    {desk.count}
                  </span>
                </button>
              );
            })}
          </nav>

          <Button
            type="button"
            variant="outline"
            className="mt-4 w-full justify-start"
            onClick={() => void runDiscover()}
            disabled={discovering}
          >
            {discovering ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            {t.redazione.runDiscover}
          </Button>
        </aside>

        <main className="min-w-0 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">

          {message && (
            <p className="mb-4 rounded-lg border border-border/60 bg-card/30 px-3 py-2 text-sm text-muted-foreground" role="status">
              {message}
            </p>
          )}

          <div className="mb-4 flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={deskSearch}
                onChange={(e) => setDeskSearch(e.target.value)}
                placeholder={t.trasparenza.searchPlaceholder}
                className="h-10 w-full rounded-lg border border-border/70 bg-card/30 pl-9 pr-3 text-sm outline-none transition-colors focus:border-ring"
              />
            </div>
            {deskSearch && (
              <Button type="button" variant="ghost" size="sm" onClick={() => setDeskSearch('')}>
                {t.trasparenza.searchClear}
              </Button>
            )}
          </div>

          <div>
        {filter === 'auto' ? (
          <SignalDesk
            signals={signals}
            spec={spec}
            locale={locale}
            timeline={slug}
            labels={{
              hint: t.redazione.signalsHint,
              empty: t.redazione.signalsEmpty,
              hidden: t.redazione.hidden,
              hide: t.redazione.hide,
              unhide: t.redazione.unhide,
              promote: t.redazione.signalPromote,
              promoted: t.redazione.signalPromoted,
              open: t.redazione.openSource,
              error: t.redazione.saveError,
              today: t.redazione.today,
              yesterday: t.redazione.yesterday,
              itemsCount: t.redazione.itemsCount,
            }}
            onChanged={() => void loadData(slug)}
          />
        ) : (
          <>
            {loading && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.redazione.loading}
              </p>
            )}

            {!loading && grouped.length === 0 && (
              <p className="border border-dashed border-border/70 px-4 py-10 text-center text-sm text-muted-foreground">
                {t.redazione.empty}
              </p>
            )}

            <div className="space-y-3">
              {grouped.map((group) => {
                const pipelineIds = group.items
                  .filter((row): row is QueueRow => row.kind === 'pipeline')
                  .map((row) => row.id);
                const allDayOn =
                  pipelineIds.length > 0 && pipelineIds.every((id) => selected.includes(id));
                const open = dayIsOpen(group.date);

                return (
                  <section key={group.date} className="border border-border/60 bg-card/30">
                    <header className="flex flex-wrap items-center gap-2 px-3 py-2.5">
                      {pipelineIds.length > 0 && (
                        <input
                          type="checkbox"
                          checked={allDayOn}
                          onChange={() => toggleDay(pipelineIds)}
                          className="size-4 accent-foreground"
                          aria-label={t.redazione.selectDay}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => toggleDayOpen(group.date)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        {open ? (
                          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                        )}
                        <h2 className="font-serif text-lg font-semibold tracking-tight">
                          {dayLabel(group.date)}
                        </h2>
                        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                          {t.redazione.itemsCount.replace('{n}', String(group.items.length))}
                        </span>
                      </button>
                    </header>

                    {open && (
                      <div className="space-y-3 border-t border-border/50 px-3 py-3">
                        {group.items.map((row) => {
                          if (row.kind === 'pipeline') {
                            return (
                              <CandidateCard
                                key={row.id}
                                c={row.candidate}
                                draft={drafts[row.id] || {}}
                                spec={spec}
                                locale={locale}
                                saving={savingId === row.id}
                                selected={selected.includes(row.id)}
                                expanded={expandedId === row.id}
                                onToggleSelect={() => toggleSelected(row.id)}
                                onToggleExpand={() =>
                                  setExpandedId((current) => (current === row.id ? null : row.id))
                                }
                                onDraft={(next) =>
                                  setDrafts((d) => ({ ...d, [row.id]: { ...d[row.id], ...next } }))
                                }
                                onPatch={patch}
                              />
                            );
                          }
                          if (row.kind === 'manual') {
                            return (
                              <ManualRow
                                key={row.id}
                                event={row.event}
                                spec={spec}
                                locale={locale}
                                onEdit={() => {
                                  setMessage(null);
                                  setConfirmManualDelete(false);
                                  setManualDraft(draftFromEvent(row.event));
                                }}
                              />
                            );
                          }
                          return (
                            <CuratedCard
                              key={row.id}
                              pin={row.pin}
                              draft={curatedDrafts[row.id] || {}}
                              spec={spec}
                              locale={locale}
                              saving={savingId === row.id}
                              expanded={expandedId === row.id}
                              onToggleExpand={() =>
                                setExpandedId((current) => (current === row.id ? null : row.id))
                              }
                              onDraft={(next) =>
                                setCuratedDrafts((d) => ({
                                  ...d,
                                  [row.id]: { ...d[row.id], ...next },
                                }))
                              }
                              onSave={saveCurated}
                            />
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}
          </div>
        </main>
      </div>

      <p className="mt-12 text-center text-sm text-muted-foreground">
        <Link href={slug === 'sentiment' ? '/timeline' : `/t/${slug}`} className="inline-flex items-center gap-1 hover:text-foreground">
          {t.redazione.backTimeline}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </p>

      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur">
          <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-medium">
              {t.redazione.selectedCount.replace('{n}', String(selected.length))}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelected([]);
                  setConfirmDelete(false);
                }}
              >
                {t.redazione.clearSelection}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={bulkBusy}
                onClick={() => void bulkReject()}
              >
                <X className="h-4 w-4" />
                {t.redazione.bulkReject}
              </Button>
              <Button
                type="button"
                variant={confirmDelete ? 'destructive' : 'outline'}
                size="sm"
                disabled={bulkBusy}
                onClick={() => void bulkDelete()}
              >
                {bulkBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                {confirmDelete ? t.redazione.bulkConfirm : t.redazione.bulkDelete}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Thumb({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    // RSS thumbs come from many CDNs; a native img avoids next/image host allowlists.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={160}
      height={100}
      className="h-20 w-28 shrink-0 rounded-md bg-muted object-cover"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function CandidateCard({
  c,
  draft,
  spec,
  locale,
  saving,
  selected,
  expanded,
  onToggleSelect,
  onToggleExpand,
  onDraft,
  onPatch,
}: {
  c: SentimentCandidate;
  draft: Partial<SentimentCandidate>;
  spec: RedactionSpec;
  locale: 'it' | 'en';
  saving: boolean;
  selected: boolean;
  expanded: boolean;
  onToggleSelect: () => void;
  onToggleExpand: () => void;
  onDraft: (next: Partial<SentimentCandidate>) => void;
  onPatch: (id: string, status?: SentimentCandidate['status']) => void;
}) {
  const t = useT();
  const quote = draft.quote?.en ?? c.quote?.en ?? '';
  const title = draft.title?.en ?? c.title.en;
  const summary = draft.summary?.en ?? c.summary.en;
  const sentiment = (draft.suggestedSentiment ?? c.suggestedSentiment) as
    | SentimentTag
    | undefined;
  // No lane means the discovery run read nothing it could name. The card says
  // so instead of defaulting to culture, which would look like a fact.
  const assignedLens = draft.lens ?? c.lens;
  const type = draft.type ?? c.type ?? 'statement';

  return (
    <article
      className={cn(
        'border bg-card/40 p-4 sm:p-5',
        selected ? 'border-foreground/40' : 'border-border/60',
      )}
    >
      <div className="flex gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggleSelect}
          className="mt-1 size-4 shrink-0 accent-foreground"
          aria-label={title}
        />
        <Thumb src={c.imageUrl} alt="" />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {c.date} · {c.personId || '—'} · {t.redazione.pipeline} · {c.status} ·{' '}
            {assignedLens
              ? `${lensLabel(spec, assignedLens, locale)} · ${typeLabel(t.trasparenza.types, type)}`
              : t.redazione.laneNone}
            {c.sourceTier ? ` · ${c.sourceTier}` : ''}
            {c.xQuoted ? ' · X' : ''}
          </p>
          <h3 className="mt-1 text-base font-semibold tracking-tight">{title}</h3>
          {!expanded && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {c.rawSnippet || c.summary.en}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <a
            href={c.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-mark hover:underline"
          >
            {t.redazione.openSource}
            <ExternalLink className="h-3 w-3" />
          </a>
          <Button type="button" variant="ghost" size="sm" onClick={onToggleExpand}>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {expanded ? t.redazione.collapse : t.redazione.expand}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4 border-t border-border/50 pt-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {c.rawSnippet || c.summary.en}
          </p>

          <div className="space-y-2">
            <Label htmlFor={`title-${c.id}`}>{t.redazione.titleField}</Label>
            <Input
              id={`title-${c.id}`}
              value={title}
              onChange={(e) =>
                onDraft({ title: { it: e.target.value, en: e.target.value } })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`summary-${c.id}`}>{t.redazione.summaryField}</Label>
            <textarea
              id={`summary-${c.id}`}
              rows={2}
              value={summary}
              onChange={(e) =>
                onDraft({ summary: { it: e.target.value, en: e.target.value } })
              }
              className={fieldClass}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`quote-${c.id}`}>{t.redazione.quote}</Label>
            <textarea
              id={`quote-${c.id}`}
              rows={3}
              value={quote}
              onChange={(e) =>
                onDraft({ quote: { it: e.target.value, en: e.target.value } })
              }
              className={fieldClass}
              placeholder={t.redazione.quotePlaceholder}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`lens-${c.id}`}>{t.redazione.lens}</Label>
              <select
                id={`lens-${c.id}`}
                value={assignedLens ?? ''}
                onChange={(e) => onDraft({ lens: e.target.value })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                {!assignedLens && <option value="">{t.redazione.laneNone}</option>}
                {spec.lenses.map((axis) => (
                  <option key={axis.key} value={axis.key}>
                    {axis.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`type-${c.id}`}>{t.redazione.eventType}</Label>
              <select
                id={`type-${c.id}`}
                value={type}
                onChange={(e) => onDraft({ type: e.target.value as EventType })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                {spec.eventTypes.map((key) => (
                  <option key={key} value={key}>
                    {typeLabel(t.trasparenza.types, key)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor={`sent-${c.id}`}>{t.redazione.sentiment}</Label>
              <select
                id={`sent-${c.id}`}
                value={sentiment || ''}
                onChange={(e) =>
                  onDraft({
                    suggestedSentiment: (e.target.value || undefined) as SentimentTag | undefined,
                  })
                }
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t.redazione.sentimentNone}</option>
                {spec.sentimentTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`date-${c.id}`}>{t.redazione.date}</Label>
              <Input
                id={`date-${c.id}`}
                type="date"
                max={localIsoDate()}
                value={draft.date ?? c.date}
                onChange={(e) => onDraft({ date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`person-${c.id}`}>{t.redazione.person}</Label>
              <select
                id={`person-${c.id}`}
                value={draft.personId ?? c.personId ?? ''}
                onChange={(e) => onDraft({ personId: e.target.value || undefined })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t.redazione.personNone}</option>
                {spec.people.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {c.status === 'published' && (
              <>
                <Button type="button" onClick={() => void onPatch(c.id)} disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {t.redazione.save}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => void onPatch(c.id, 'pending')}
                  disabled={saving}
                >
                  {t.redazione.unpublish}
                </Button>
              </>
            )}
            {c.status !== 'published' && (
              <Button type="button" onClick={() => void onPatch(c.id, 'published')} disabled={saving}>
                <Check className="h-4 w-4" />
                {t.redazione.publish}
              </Button>
            )}
            {c.status !== 'rejected' && (
              <Button
                type="button"
                variant="outline"
                onClick={() => void onPatch(c.id, 'rejected')}
                disabled={saving}
              >
                <X className="h-4 w-4" />
                {t.redazione.reject}
              </Button>
            )}
            {c.status === 'rejected' && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => void onPatch(c.id, 'pending')}
                disabled={saving}
              >
                {t.redazione.restore}
              </Button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

function CuratedCard({
  pin,
  draft,
  spec,
  locale,
  saving,
  expanded,
  onToggleExpand,
  onDraft,
  onSave,
}: {
  pin: CuratedPin;
  draft: CuratedDraft;
  spec: RedactionSpec;
  locale: 'it' | 'en';
  saving: boolean;
  expanded: boolean;
  onToggleExpand: () => void;
  onDraft: (next: CuratedDraft) => void;
  onSave: (id: string, hidden?: boolean) => void;
}) {
  const t = useT();
  const event = pin.event;
  const title = draft.title ?? event.title;
  const summary = draft.summary ?? event.summary;
  const quote = draft.quote ?? event.quote ?? { it: '', en: '' };
  const canHide = event.id !== PRESENT_PIN_ID;

  const setLocale = (
    field: 'title' | 'summary' | 'quote' | 'sourceLabel',
    lang: 'it' | 'en',
    value: string,
  ) => {
    const current =
      field === 'title'
        ? title
        : field === 'summary'
          ? summary
          : field === 'quote'
            ? quote
            : (draft.sourceLabel ?? event.sourceLabel);
    onDraft({ [field]: { ...current, [lang]: value } });
  };

  return (
    <article
      className={cn(
        'border bg-card/40 p-4 sm:p-5',
        pin.hidden ? 'border-dashed border-border/50 opacity-70' : 'border-border/60',
      )}
    >
      <div className="flex gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {event.date} · {event.personId || '—'} · {t.redazione.curated} · {pin.themeName[locale]}
            {pin.edited ? ` · ${t.redazione.edited}` : ''}
            {pin.hidden ? ` · ${t.redazione.hidden}` : ''}
          </p>
          <h3 className="mt-1 text-base font-semibold tracking-tight">{title[locale]}</h3>
          {!expanded && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{summary[locale]}</p>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <a
            href={draft.sourceUrl ?? event.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-mark hover:underline"
          >
            {t.redazione.openSource}
            <ExternalLink className="h-3 w-3" />
          </a>
          <Button type="button" variant="ghost" size="sm" onClick={onToggleExpand}>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {expanded ? t.redazione.collapse : t.redazione.expand}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4 border-t border-border/50 pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`ct-it-${event.id}`}>{t.redazione.titleIt}</Label>
              <Input
                id={`ct-it-${event.id}`}
                value={title.it}
                onChange={(e) => setLocale('title', 'it', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`ct-en-${event.id}`}>{t.redazione.titleEn}</Label>
              <Input
                id={`ct-en-${event.id}`}
                value={title.en}
                onChange={(e) => setLocale('title', 'en', e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`cs-it-${event.id}`}>{t.redazione.summaryIt}</Label>
              <textarea
                id={`cs-it-${event.id}`}
                rows={3}
                value={summary.it}
                onChange={(e) => setLocale('summary', 'it', e.target.value)}
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`cs-en-${event.id}`}>{t.redazione.summaryEn}</Label>
              <textarea
                id={`cs-en-${event.id}`}
                rows={3}
                value={summary.en}
                onChange={(e) => setLocale('summary', 'en', e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`cq-it-${event.id}`}>{t.redazione.quoteIt}</Label>
              <textarea
                id={`cq-it-${event.id}`}
                rows={3}
                value={quote.it}
                onChange={(e) => setLocale('quote', 'it', e.target.value)}
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`cq-en-${event.id}`}>{t.redazione.quoteEn}</Label>
              <textarea
                id={`cq-en-${event.id}`}
                rows={3}
                value={quote.en}
                onChange={(e) => setLocale('quote', 'en', e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`c-source-url-${event.id}`}>{t.redazione.sourceUrl}</Label>
            <Input
              id={`c-source-url-${event.id}`}
              type="url"
              value={draft.sourceUrl ?? event.sourceUrl}
              onChange={(e) => onDraft({ sourceUrl: e.target.value })}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`c-source-label-it-${event.id}`}>{t.redazione.sourceLabelIt}</Label>
              <Input
                id={`c-source-label-it-${event.id}`}
                value={(draft.sourceLabel ?? event.sourceLabel).it}
                onChange={(e) => setLocale('sourceLabel', 'it', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`c-source-label-en-${event.id}`}>{t.redazione.sourceLabelEn}</Label>
              <Input
                id={`c-source-label-en-${event.id}`}
                value={(draft.sourceLabel ?? event.sourceLabel).en}
                onChange={(e) => setLocale('sourceLabel', 'en', e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor={`c-sent-${event.id}`}>{t.redazione.sentiment}</Label>
              <select
                id={`c-sent-${event.id}`}
                value={draft.sentiment ?? event.sentiment ?? ''}
                onChange={(e) =>
                  onDraft({ sentiment: (e.target.value || '') as SentimentTag | '' })
                }
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t.redazione.sentimentNone}</option>
                {spec.sentimentTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`c-date-${event.id}`}>{t.redazione.date}</Label>
              <Input
                id={`c-date-${event.id}`}
                type="date"
                max={localIsoDate()}
                value={draft.date ?? event.date}
                disabled={event.id === PRESENT_PIN_ID}
                onChange={(e) => onDraft({ date: e.target.value })}
              />
            </div>
            <label className="flex min-h-9 items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={draft.duration ?? (event.duration !== undefined)}
                onChange={(e) => onDraft({ duration: e.target.checked })}
                className="accent-foreground"
              />
              {t.redazione.duration}
            </label>
            {(draft.duration ?? (event.duration !== undefined)) && (
              <div className="space-y-2">
                <Label htmlFor={`c-end-date-${event.id}`}>{t.redazione.endDate}</Label>
                <Input
                  id={`c-end-date-${event.id}`}
                  type="date"
                  min={draft.date ?? event.date}
                  max={localIsoDate()}
                  value={draft.endDate ?? event.duration?.endDate ?? ''}
                  onChange={(e) => onDraft({ endDate: e.target.value })}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor={`c-person-${event.id}`}>{t.redazione.person}</Label>
              <select
                id={`c-person-${event.id}`}
                value={draft.personId ?? event.personId ?? ''}
                onChange={(e) => onDraft({ personId: e.target.value })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t.redazione.personNone}</option>
                {spec.people.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor={`c-lens-${event.id}`}>{t.redazione.lens}</Label>
              <select
                id={`c-lens-${event.id}`}
                value={draft.lens ?? event.lens ?? ''}
                onChange={(e) => onDraft({ lens: e.target.value })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                {spec.lenses.map((axis) => (
                  <option key={axis.key} value={axis.key}>{axis.label[locale]}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`c-type-${event.id}`}>{t.redazione.eventType}</Label>
              <select
                id={`c-type-${event.id}`}
                value={draft.type ?? event.type}
                onChange={(e) => onDraft({ type: e.target.value as EventType })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                {spec.eventTypes.map((key) => (
                  <option key={key} value={key}>{typeLabel(t.trasparenza.types, key)}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`c-actor-${event.id}`}>{t.redazione.actor}</Label>
              <select
                id={`c-actor-${event.id}`}
                value={draft.actorId ?? event.actorId ?? ''}
                onChange={(e) => onDraft({ actorId: e.target.value })}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t.redazione.actorNone}</option>
                {spec.actors.map((actor) => (
                  <option key={actor.id} value={actor.id}>{actor.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`c-amount-${event.id}`}>{t.redazione.amount}</Label>
              <Input
                id={`c-amount-${event.id}`}
                type="number"
                min={0}
                step={1}
                value={draft.amountEur ?? event.amountEur ?? ''}
                onChange={(e) => onDraft({ amountEur: e.target.value ? Number(e.target.value) : undefined })}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={() => void onSave(event.id)} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {t.redazione.save}
            </Button>
            {canHide && !pin.hidden && (
              <Button
                type="button"
                variant="outline"
                onClick={() => void onSave(event.id, true)}
                disabled={saving}
              >
                <EyeOff className="h-4 w-4" />
                {t.redazione.hide}
              </Button>
            )}
            {pin.hidden && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => void onSave(event.id, false)}
                disabled={saving}
              >
                <Eye className="h-4 w-4" />
                {t.redazione.unhide}
              </Button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

function ManualRow({
  event,
  spec,
  locale,
  onEdit,
}: {
  event: CreatedEvent;
  spec: RedactionSpec;
  locale: 'it' | 'en';
  onEdit: () => void;
}) {
  const t = useT();
  return (
    <article className="border border-border/60 bg-card/40 p-4 sm:p-5">
      <div className="flex gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {event.date} · {event.personId || '—'} · {t.redazione.manual} ·{' '}
            {lensLabel(spec, event.lens, locale)} · {typeLabel(t.trasparenza.types, event.type)}
          </p>
          <h3 className="mt-1 text-base font-semibold tracking-tight">{event.title[locale]}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{event.summary[locale]}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <a
            href={event.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-mark hover:underline"
          >
            {t.redazione.openSource}
            <ExternalLink className="h-3 w-3" />
          </a>
          <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="h-4 w-4" />
            {t.redazione.expand}
          </Button>
        </div>
      </div>
    </article>
  );
}

function ManualForm({
  draft,
  spec,
  locale,
  saving,
  confirmDelete,
  onChange,
  onSave,
  onCancel,
  onDelete,
}: {
  draft: ManualDraft;
  spec: RedactionSpec;
  locale: 'it' | 'en';
  saving: boolean;
  confirmDelete: boolean;
  onChange: (next: Partial<ManualDraft>) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: (id: string) => void;
}) {
  const t = useT();
  const hasQuote = Boolean(draft.quoteIt.trim() || draft.quoteEn.trim());

  return (
    <section className="mt-8 border border-foreground/30 bg-card/40 p-4 sm:p-6">
      <h2 id="manual-form-title" className="font-serif text-xl font-semibold tracking-tight">
        {draft.id ? t.redazione.editPin : t.redazione.newPin}
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="m-date">{t.redazione.date}</Label>
          <Input
            id="m-date"
            type="date"
            max={localIsoDate()}
            value={draft.date}
            onChange={(e) => onChange({ date: e.target.value })}
          />
        </div>
        <label className="flex min-h-9 items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={draft.duration}
            onChange={(e) => onChange({ duration: e.target.checked })}
            className="accent-foreground"
          />
          {t.redazione.duration}
        </label>
        {draft.duration && (
          <div className="space-y-2">
            <Label htmlFor="m-end-date">{t.redazione.endDate}</Label>
            <Input
              id="m-end-date"
              type="date"
              min={draft.date}
              max={localIsoDate()}
              value={draft.endDate}
              onChange={(e) => onChange({ endDate: e.target.value })}
            />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="m-lens">{t.redazione.lens}</Label>
          <select
            id="m-lens"
            value={draft.lens}
            onChange={(e) => onChange({ lens: e.target.value })}
            className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
          >
            {spec.lenses.map((axis) => (
              <option key={axis.key} value={axis.key}>
                {axis.label[locale]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-type">{t.redazione.eventType}</Label>
          <select
            id="m-type"
            value={draft.type}
            onChange={(e) => onChange({ type: e.target.value as EventType })}
            className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
          >
            {spec.eventTypes.map((key) => (
              <option key={key} value={key}>
                {typeLabel(t.trasparenza.types, key)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-title-it">{t.redazione.titleIt}</Label>
          <Input
            id="m-title-it"
            value={draft.titleIt}
            onChange={(e) => onChange({ titleIt: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-title-en">{t.redazione.titleEn}</Label>
          <Input
            id="m-title-en"
            value={draft.titleEn}
            onChange={(e) => onChange({ titleEn: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-summary-it">{t.redazione.summaryIt}</Label>
          <textarea
            id="m-summary-it"
            rows={3}
            value={draft.summaryIt}
            onChange={(e) => onChange({ summaryIt: e.target.value })}
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-summary-en">{t.redazione.summaryEn}</Label>
          <textarea
            id="m-summary-en"
            rows={3}
            value={draft.summaryEn}
            onChange={(e) => onChange({ summaryEn: e.target.value })}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-detail-it">{t.redazione.detailIt}</Label>
          <textarea
            id="m-detail-it"
            rows={2}
            value={draft.detailIt}
            onChange={(e) => onChange({ detailIt: e.target.value })}
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-detail-en">{t.redazione.detailEn}</Label>
          <textarea
            id="m-detail-en"
            rows={2}
            value={draft.detailEn}
            onChange={(e) => onChange({ detailEn: e.target.value })}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-quote-it">{t.redazione.quoteIt}</Label>
          <textarea
            id="m-quote-it"
            rows={3}
            value={draft.quoteIt}
            onChange={(e) => onChange({ quoteIt: e.target.value })}
            className={fieldClass}
            placeholder={t.redazione.quotePlaceholder}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-quote-en">{t.redazione.quoteEn}</Label>
          <textarea
            id="m-quote-en"
            rows={3}
            value={draft.quoteEn}
            onChange={(e) => onChange({ quoteEn: e.target.value })}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="m-person">{t.redazione.person}</Label>
          <select
            id="m-person"
            value={draft.personId}
            onChange={(e) => onChange({ personId: e.target.value })}
            className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
          >
            <option value="">{t.redazione.personNone}</option>
            {spec.people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-actor">{t.redazione.actor}</Label>
          <select
            id="m-actor"
            value={draft.actorId}
            onChange={(e) => onChange({ actorId: e.target.value })}
            className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
          >
            <option value="">{t.redazione.actorNone}</option>
            {spec.actors.map((actor) => (
              <option key={actor.id} value={actor.id}>
                {actor.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-sentiment">{t.redazione.sentiment}</Label>
          <select
            id="m-sentiment"
            value={draft.sentiment}
            disabled={!hasQuote}
            onChange={(e) =>
              onChange({ sentiment: (e.target.value || '') as SentimentTag | '' })
            }
            className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm disabled:opacity-50"
          >
            <option value="">{t.redazione.sentimentNone}</option>
            {spec.sentimentTags.map((tag) => (
              <option key={tag} value={tag}>
                {sentimentLabel(t.trasparenza.sentiments, tag)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-amount">{t.redazione.amount}</Label>
          <Input
            id="m-amount"
            type="number"
            min={0}
            step={1}
            value={draft.amountEur}
            onChange={(e) => onChange({ amountEur: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-source">{t.redazione.sourceUrl}</Label>
          <Input
            id="m-source"
            type="url"
            value={draft.sourceUrl}
            onChange={(e) => onChange({ sourceUrl: e.target.value })}
            placeholder="https://…"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="m-src-it">{t.redazione.sourceLabelIt}</Label>
          <Input
            id="m-src-it"
            value={draft.sourceLabelIt}
            onChange={(e) => onChange({ sourceLabelIt: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="m-src-en">{t.redazione.sourceLabelEn}</Label>
          <Input
            id="m-src-en"
            value={draft.sourceLabelEn}
            onChange={(e) => onChange({ sourceLabelEn: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button type="button" onClick={onSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {draft.id ? t.redazione.save : t.redazione.createPin}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel} disabled={saving}>
          {t.redazione.cancel}
        </Button>
        {draft.id && (
          <Button
            type="button"
            variant={confirmDelete ? 'destructive' : 'outline'}
            className="ml-auto"
            onClick={() => onDelete(draft.id as string)}
            disabled={saving}
          >
            <Trash2 className="h-4 w-4" />
            {confirmDelete ? t.redazione.deletePinConfirm : t.redazione.deletePin}
          </Button>
        )}
      </div>
    </section>
  );
}
