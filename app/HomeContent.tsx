'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { useAppStore } from '@/store/useAppStore';
import { formatEventDate } from '@/lib/data/trasparenza';
import {
  axisFrom,
  axisTicks,
  axisTo,
  catalog,
  latestDate,
  totalEvents,
} from '@/lib/data/catalog';
import { paths } from '@/lib/seo';

const DONATE_URL = 'https://buymeacoffee.com/relatronica';
const RELATRONICA_URL = 'https://relatronica.com';

/** Hex → rgba, so a timeline's colour can tint its card without a class per hue. */
function tint(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const chip =
  'inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground';

export default function HomeContent() {
  const t = useT();
  const locale = useAppStore((s) => s.locale) as 'it' | 'en';

  return (
    <div className="relative">
      {/* Header — kept deliberately small: the catalogue is the page. */}
      <section className="relative isolate">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 lg:-mr-[21.5rem] bg-[radial-gradient(60%_85%_at_8%_-10%,color-mix(in_oklch,var(--primary)_32%,transparent),transparent_62%),radial-gradient(48%_70%_at_92%_-5%,color-mix(in_oklch,var(--secondary)_62%,transparent),transparent_58%),radial-gradient(85%_75%_at_50%_125%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_62%)] [mask-image:linear-gradient(to_bottom,black_58%,transparent)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-[calc(var(--nav-clearance)+3rem)] sm:px-6 sm:pb-20 sm:pt-[calc(var(--nav-clearance)+4rem)] lg:px-8">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl">
            <motion.p
              custom={0}
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-[0.22em] text-mark"
            >
              Segno ·{' '}
              <a
                href={RELATRONICA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-mark/80 hover:underline"
              >
                {t.home.mastheadOrg}
              </a>
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="mt-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]"
            >
              {t.hero.title}
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
              <span className={chip}>
                {totalEvents} {t.hero.statsEvents}
              </span>
              <span className={chip}>
                {t.home.domainsLabel.replace('{count}', String(catalog.length))}
              </span>
              <span className={chip}>
                {axisFrom}–{axisTo}
              </span>
              <span className={chip}>
                {t.home.updatedLabel} {formatEventDate(latestDate, locale)}
              </span>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href="#catalogo"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground elev-1 transition-all hover:elev-2 hover:bg-primary/90"
              >
                {t.hero.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={paths.metodo}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-primary transition-colors hover:bg-accent"
              >
                {t.home.metodoCta}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogo" className="relative scroll-mt-24 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-mark">
              {t.home.catalogEyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
              {t.home.catalogTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.home.catalogSubtitle}</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {catalog.map((entry, index) => {
              const { fromYear, toYear, count } = entry.range;
              const Icon = entry.icon;
              const left = ((fromYear - axisFrom) / (axisTo - axisFrom)) * 100;
              const width = Math.max(((toYear - fromYear) / (axisTo - axisFrom)) * 100, 2);
              const range = t.home.cardRange
                .replace('{from}', String(fromYear))
                .replace('{to}', String(toYear));
              const events = t.home.cardEvents.replace('{count}', String(count));

              return (
                <motion.li
                  key={entry.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  className="flex"
                >
                  <Link
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full flex-col overflow-hidden rounded-xl bg-card elev-1 transition-all hover:elev-2"
                  >
                    <div
                      className="relative h-36 w-full overflow-hidden sm:h-40"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${tint(entry.color, 1)} 0%, ${tint(entry.color, 0.72)} 50%, ${tint(entry.color, 0.42)} 100%)`,
                      }}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(75%_130%_at_18%_-10%,rgba(255,255,255,0.32),transparent_60%)]"
                      />
                      <span
                        aria-hidden
                        className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm elev-1"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      {entry.flagship && (
                        <span className="absolute right-4 top-4 rounded-full bg-background/85 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-foreground backdrop-blur-sm">
                          {t.lab.flagshipBadge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-medium tracking-tight">
                        {t.home[entry.nameKey]}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                        {t.home[entry.standfirstKey]}
                      </p>

                      <div className="relative mt-5 h-6" aria-hidden>
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
                        {axisTicks.map((year) => (
                          <span
                            key={year}
                            className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-border"
                            style={{ left: `${((year - axisFrom) / (axisTo - axisFrom)) * 100}%` }}
                          />
                        ))}
                        <span
                          className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full"
                          style={{
                            left: `${Math.max(0, left)}%`,
                            width: `${Math.min(100 - Math.max(0, left), width)}%`,
                            backgroundColor: entry.color,
                          }}
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                          {range} · {events}
                        </span>
                        <span
                          className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors"
                          style={{ backgroundColor: tint(entry.color, 0.14), color: entry.color }}
                        >
                          {t.home.cardOpen}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Contribute */}
      <section
        id="contribuire"
        className="relative scroll-mt-24 border-t border-border/60 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              {t.home.contactTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.home.contactText}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/segnala"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground elev-1 transition-all hover:elev-2 hover:bg-primary/90"
              >
                {t.nav.segnala}
              </Link>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
              >
                {t.nav.donate}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
