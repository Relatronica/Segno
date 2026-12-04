'use client';

import { useEffect, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Globe, Heart, Link2, PanelRight, Share2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useIsDesktop } from '@/lib/useIsDesktop';
import { useT } from '@/lib/i18n/useT';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { cn } from '@/lib/utils';
import { formatEventDate } from '@/lib/data/trasparenza';
import { axisFrom, axisTo, catalog, latestDate, totalEvents } from '@/lib/data/catalog';
import { SITE_NAME, SITE_URL, SOURCE_URL, paths } from '@/lib/seo';

const DONATE_URL = 'https://buymeacoffee.com/relatronica';
const currentYear = new Date().getFullYear();

const subscribeNoop = () => () => {};
const getNativeShareClient = () =>
  typeof navigator !== 'undefined' && typeof navigator.share === 'function';

const quietButton =
  'inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent';
const iconButton =
  'inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground';

/**
 * Site-wide panel on the right, next to the page content. On desktop (`lg:`)
 * the shell docks it in flow so it never covers the footer; below that it
 * slides in as a drawer over the page. There is no top bar: the rail carries
 * the brand and its own floating toggle, plus everything that used to sit up
 * there — navigation, language, theme, report, donate, source — and the
 * service information that is not the page itself: overview numbers, the
 * domain legend, how to read and how to cite/share.
 */
export function SideRail() {
  const t = useT();
  const pathname = usePathname();
  const isDesktop = useIsDesktop();
  const locale = useAppStore((s) => s.locale) as 'it' | 'en';
  const setLocale = useAppStore((s) => s.setLocale);
  const drawerOpen = useAppStore((s) => s.drawerOpen);
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const [copied, setCopied] = useState<'cite' | 'link' | null>(null);
  // Which reading section the panel shows. Kept in local state so it survives
  // navigation: the rail lives in the root layout and never unmounts.
  const [panel, setPanel] = useState<'overview' | 'guide' | 'share'>('overview');
  const canNativeShare = useSyncExternalStore(subscribeNoop, getNativeShareClient, () => false);

  // The immersive timelines draw a `fixed inset-0` canvas with their own chrome;
  // the panel would overlap them, so it only lives on the reading pages.
  const immersive = pathname === '/timeline' || pathname.startsWith('/t/');

  // The desktop rail is always docked; only the overlay drawer below the
  // breakpoint has an open/closed state.
  const open = isDesktop || drawerOpen;

  // Walking away from the drawer should dismiss it; only the overlay, so the
  // desktop rail stays pinned across navigation.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname, setDrawerOpen]);

  // Escape closes the overlay drawer.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  const shareUrl = SITE_URL;
  const shareText = t.home.shareText;
  const citation = `${SITE_NAME} (${currentYear}). ${t.home.citeWork}. Relatronica. ${SITE_URL}`;

  const copy = async (text: string, key: 'cite' | 'link') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // ignore
    }
  };

  const shareMastodon = () => {
    const instance = window.prompt(t.home.mastodonPrompt, 'mastodon.social');
    if (!instance) return;
    const host = instance.replace(/^https?:\/\//, '').replace(/\/$/, '');
    const url = `https://${host}/share?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareBluesky = () => {
    const url = `https://bsky.app/intent/compose?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { href: '/', label: t.nav.home, active: pathname === '/' },
    { href: paths.lab, label: t.nav.timeline, active: pathname === paths.lab },
    { href: paths.metodo, label: t.nav.metodo, active: pathname === paths.metodo },
    { href: paths.chiSiamo, label: t.nav.chiSiamo, active: pathname === paths.chiSiamo },
  ];

  const stats = [
    { value: String(totalEvents), label: t.hero.statsEvents },
    { value: String(catalog.length), label: t.rail.domainsLabel },
    { value: `${axisFrom}–${axisTo}`, label: t.rail.yearsLabel },
    { value: formatEventDate(latestDate, locale), label: t.home.updatedLabel },
  ];

  const panels = [
    { id: 'overview', label: t.rail.statsTitle },
    { id: 'guide', label: t.rail.tabGuide },
    { id: 'share', label: t.rail.tabShare },
  ] as const;

  // Arrow keys move between tabs, as expected of an ARIA tablist.
  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const index = panels.findIndex((item) => item.id === panel);
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % panels.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + panels.length) % panels.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = panels.length - 1;
    else return;
    event.preventDefault();
    const id = panels[next].id;
    setPanel(id);
    document.getElementById(`rail-tab-${id}`)?.focus();
  };

  if (immersive) return null;

  return (
    <>
      <AnimatePresence>
        {drawerOpen && (
          <motion.button
            type="button"
            aria-label={t.rail.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        aria-hidden={!open}
        inert={!open}
        className={cn(
          // Mobile: an edge-to-edge overlay drawer.
          'fixed inset-y-0 right-0 z-40 w-[min(20rem,calc(100vw-3rem))] border-border/60 transition-transform duration-300 ease-out max-lg:border-l max-lg:bg-card/95 max-lg:backdrop-blur-xl max-lg:elev-3',
          drawerOpen ? 'translate-x-0' : 'translate-x-full',
          // Desktop: a floating glass panel pinned to the viewport, so it stays
          // put while the page scrolls and is exactly as tall as the screen.
          // The page background bleeds under it and shows through, blurred by
          // the glass, so rail and page share one continuous background while
          // the surface keeps the text readable. The border and elevation still
          // read it as a panel, and the shell reserves its width so it never
          // overlaps the content.
          'lg:fixed lg:top-3 lg:right-3 lg:bottom-3 lg:z-40 lg:w-80 lg:translate-x-0 lg:rounded-2xl lg:border lg:border-border/60 lg:bg-background/60 lg:backdrop-blur-xl lg:backdrop-saturate-150 lg:elev-2 lg:overflow-hidden',
        )}
      >
        <div className="flex h-full w-full flex-col lg:w-80">
          <div className="flex flex-1 flex-col gap-7 overflow-y-auto px-5 pb-6 pt-5">
            <div>
              <Link href="/" aria-label="Segno" className="inline-flex items-center gap-2.5 rounded-lg">
                <Image
                  src="/segno_logo.png"
                  alt=""
                  width={26}
                  height={26}
                  className="dark:hidden"
                  priority
                />
                <Image
                  src="/segno_logo_white.png"
                  alt=""
                  width={26}
                  height={26}
                  className="hidden dark:block"
                  priority
                />
                <span className="text-lg font-medium tracking-tight">Segno</span>
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                {t.rail.tagline}
              </p>
            </div>

            {/* Site navigation */}
            <nav aria-label={t.footer.navigation}>
              <ul className="space-y-0.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.active ? 'page' : undefined}
                      className={cn(
                        'flex items-center rounded-lg px-2.5 py-2 text-sm font-medium transition-colors',
                        item.active
                          ? 'bg-secondary text-secondary-foreground'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Primary actions */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/segnala"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground elev-1 transition-all hover:elev-2 hover:bg-primary/90"
              >
                {t.nav.segnala}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-[13px] font-medium transition-colors hover:bg-accent"
              >
                <Heart className="h-3.5 w-3.5" />
                {t.nav.donate}
              </a>
            </div>

            <div>
              <div
                role="tablist"
                onKeyDown={onPanelKeyDown}
                className="flex gap-1 rounded-full bg-muted p-1"
              >
                {panels.map((item) => {
                  const selected = panel === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`rail-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`rail-panel-${item.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setPanel(item.id)}
                      className={cn(
                        'flex-1 rounded-full px-2 py-1.5 text-xs font-medium transition-colors',
                        selected
                          ? 'bg-background text-foreground elev-1'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div
                id={`rail-panel-${panel}`}
                role="tabpanel"
                aria-labelledby={`rail-tab-${panel}`}
                className="mt-5"
              >
                {panel === 'overview' && (
                  <>
                    <dl className="grid grid-cols-2 gap-3">
                      {stats.map((stat) => (
                        <div key={stat.label} className="rounded-xl bg-muted px-3 py-2.5">
                          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                            {stat.label}
                          </dt>
                          <dd className="mt-0.5 text-lg font-medium tabular-nums">{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <h2 className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {t.rail.legendTitle}
                    </h2>
                    <ul className="mt-3 space-y-0.5">
                      {catalog.map((entry) => (
                        <li key={entry.key}>
                          <Link
                            href={entry.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
                          >
                            <span
                              aria-hidden
                              className="size-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: entry.color }}
                            />
                            <span className="flex-1 truncate">{t.home[entry.nameKey]}</span>
                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                              {entry.range.count}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {panel === 'guide' && (
                  <>
                    <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {t.rail.guideTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {t.home.methodSubtitle}
                    </p>
                    <Link
                      href={paths.metodo}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      {t.home.aboutLink}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}

                {panel === 'share' && (
                  <>
                    <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {t.rail.citeTitle}
                    </h2>
                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-muted p-3">
                      <code className="min-w-0 flex-1 break-words font-mono text-[11px] leading-relaxed">
                        {citation}
                      </code>
                      <button
                        type="button"
                        onClick={() => copy(citation, 'cite')}
                        aria-label={t.home.copyLink}
                        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-accent"
                      >
                        {copied === 'cite' ? (
                          <Check className="h-3.5 w-3.5 text-mark" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button type="button" onClick={() => copy(shareUrl, 'link')} className={quietButton}>
                        {copied === 'link' ? (
                          <Check className="h-3.5 w-3.5 text-mark" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copied === 'link' ? t.home.copied : t.home.copyLink}
                      </button>
                      <button type="button" onClick={shareMastodon} className={quietButton}>
                        <Link2 className="h-3.5 w-3.5" />
                        Mastodon
                      </button>
                      <button type="button" onClick={shareBluesky} className={quietButton}>
                        Bluesky
                      </button>
                      <button type="button" onClick={shareLinkedIn} className={quietButton}>
                        LinkedIn
                      </button>
                      {canNativeShare && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.share({ title: 'Segno', text: shareText, url: shareUrl });
                            } catch {
                              // user cancelled
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all hover:bg-primary/90"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                          {t.home.shareNative}
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Settings pinned at the foot of the panel: language, theme and the
              source link sit together, clearly separated from the reading
              content above. */}
          <div className="border-t border-border/60 px-5 py-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t.rail.settingsTitle}
            </h2>
            <div className="mt-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLocale(locale === 'it' ? 'en' : 'it')}
                className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label={locale === 'it' ? 'Cambia lingua' : 'Change language'}
              >
                <Globe className="h-4 w-4" />
                <span className="text-xs font-medium uppercase">{locale}</span>
              </button>
              <ThemeToggle />
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.source}
                title={t.footer.source}
                className={iconButton}
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Below the docking breakpoint the rail is an overlay drawer, so it
          needs its own floating opener, anchored top-right. On desktop the rail
          is always docked, so there is no toggle. */}
      {!isDesktop && (
        <button
          type="button"
          onClick={() => setDrawerOpen(!drawerOpen)}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? t.rail.close : t.rail.open}
          title={drawerOpen ? t.rail.close : t.rail.open}
          className="fixed right-4 top-4 z-50 inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-background/85 text-muted-foreground backdrop-blur-xl elev-1 transition-colors hover:bg-accent hover:text-foreground"
        >
          <PanelRight className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
