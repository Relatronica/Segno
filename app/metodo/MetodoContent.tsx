'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, CircleDashed } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { useAppStore } from '@/store/useAppStore';
import { roadmapPhases, type PhaseStatus } from '@/lib/data/roadmap';
import { homeFaqs } from '@/lib/data/home-faq';
import { ALL_LENSES, LENS_META, lensOf, unifiedTheme } from '@/lib/data/trasparenza';
import { paths } from '@/lib/seo';

const METHOD_FAQ_IDS = ['what', 'themes', 'sources', 'causation'];
const methodFaqs = METHOD_FAQ_IDS.map((id) => homeFaqs.find((faq) => faq.id === id)).filter(
  (faq): faq is (typeof homeFaqs)[number] => Boolean(faq),
);

const lensIndex = ALL_LENSES.map((lens) => ({
  lens,
  meta: LENS_META[lens],
  count: unifiedTheme.events.filter((event) => lensOf(event) === lens).length,
}));

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const inView = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

const statusStyles: Record<
  PhaseStatus,
  { labelKey: 'statusDone' | 'statusActive' | 'statusNext'; icon: typeof CheckCircle2; className: string }
> = {
  done: {
    labelKey: 'statusDone',
    icon: CheckCircle2,
    className: 'text-mark bg-mark-muted',
  },
  active: {
    labelKey: 'statusActive',
    icon: CircleDashed,
    className: 'text-amber-800 bg-amber-500/10 dark:text-amber-300',
  },
  next: {
    labelKey: 'statusNext',
    icon: CircleDashed,
    className: 'text-muted-foreground bg-muted/60',
  },
};

export default function MetodoContent() {
  const t = useT();
  const locale = useAppStore((s) => s.locale) as 'it' | 'en';
  const m = t.metodo;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[45vh] lg:-mr-[21.5rem] bg-[radial-gradient(ellipse_at_18%_-10%,color-mix(in_oklch,var(--mark)_12%,transparent),transparent_55%),radial-gradient(ellipse_at_92%_8%,color-mix(in_oklch,var(--ink)_8%,transparent),transparent_45%)]"
      />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-[calc(var(--nav-clearance)+3rem)] sm:px-6 sm:pt-[calc(var(--nav-clearance)+4rem)] lg:px-8">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p
            custom={0}
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.22em] text-mark"
          >
            {m.eyebrow}
          </motion.p>
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="mt-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]"
          >
            {m.title}
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground"
          >
            {m.subtitle}
          </motion.p>
        </motion.div>
      </section>

      {/* Method */}
      <section className="relative border-t border-border/50 bg-muted/15">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-2xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{t.home.methodTitle}</h2>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              {t.home.methodSubtitle}
            </p>
          </motion.div>

          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {methodFaqs.map((faq) => (
              <div key={faq.id}>
                <dt className="text-sm font-medium tracking-tight">{faq.question[locale]}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {faq.answer[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Lenses */}
      <section className="relative border-t border-border/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{t.home.indexTitle}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.home.indexSubtitle}</p>
          </div>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/50 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {lensIndex.map(({ lens, meta, count }) => (
              <li key={lens} className="bg-background">
                <Link
                  href={`/timeline?lente=${lens}`}
                  className="group flex h-full flex-col p-4 transition-colors hover:bg-accent/40"
                >
                  <span
                    aria-hidden
                    className="block h-1 w-8 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <span className="mt-4 text-base font-medium tracking-tight">{meta.label[locale]}</span>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-pretty text-muted-foreground">
                    {meta.blurb[locale]}
                  </p>
                  <span className="mt-4 font-mono text-xs tabular-nums text-muted-foreground">
                    {t.home.indexEntries.replace('{count}', String(count))}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative border-t border-border/50 bg-muted/15">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{t.home.roadmapTitle}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.home.roadmapSubtitle}</p>
          </div>

          <ol className="mt-12 space-y-0">
            {roadmapPhases.map((phase, index) => {
              const meta = statusStyles[phase.status];
              const Icon = meta.icon;
              return (
                <motion.li
                  key={phase.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="relative flex gap-4 border-l border-border/60 pb-10 pl-6 last:pb-0 sm:gap-6 sm:pl-8"
                >
                  <span
                    className={`absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full ${meta.className}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-medium tracking-tight">{phase.title[locale]}</h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.className}`}>
                        {t.home[meta.labelKey]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {phase.description[locale]}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-border/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {t.home.contactText}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/segnala"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground elev-1 transition-all hover:elev-2 hover:bg-primary/90"
              >
                {t.nav.segnala}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={paths.chiSiamo}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-primary transition-colors hover:bg-accent"
              >
                {t.home.aboutLink}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
