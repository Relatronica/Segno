'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { paths, SOURCE_URL } from '@/lib/seo';

const RELATRONICA_URL = 'https://relatronica.com';
const CONTENT_LICENSE_URL = `${SOURCE_URL}/blob/main/LICENSE-CONTENT`;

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

export default function ChiSiamoContent() {
  const t = useT();
  const a = t.chiSiamo;
  const points = Object.values(a.independencePoints);

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[55vh] lg:-mr-[21.5rem] bg-[radial-gradient(ellipse_at_18%_-10%,color-mix(in_oklch,var(--mark)_12%,transparent),transparent_55%),radial-gradient(ellipse_at_92%_8%,color-mix(in_oklch,var(--ink)_8%,transparent),transparent_45%)]"
      />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-14 pt-[calc(var(--nav-clearance)+3rem)] sm:px-6 sm:pt-[calc(var(--nav-clearance)+4rem)] lg:px-8">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p
            custom={0}
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.22em] text-mark"
          >
            {a.eyebrow}
          </motion.p>
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="mt-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]"
          >
            {a.title}
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground"
          >
            {a.intro}
          </motion.p>
        </motion.div>
      </section>

      {/* Why */}
      <section className="relative border-t border-border/50 bg-muted/15">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{a.whyTitle}</h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{a.whyText1}</p>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{a.whyText2}</p>
          </motion.div>
        </div>
      </section>

      {/* Identity */}
      <section className="relative border-t border-border/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{a.identityTitle}</h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{a.identityText1}</p>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{a.identityText2}</p>
            <a
              href={RELATRONICA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              {a.identityCta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Independence */}
      <section className="relative border-t border-border/50 bg-muted/15">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{a.independenceTitle}</h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
              {a.independenceText}
            </p>
          </motion.div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {points.map((point) => (
              <li key={point} className="rounded-xl bg-card p-5 elev-1">
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section className="relative border-t border-border/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{a.methodTitle}</h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{a.methodText1}</p>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{a.methodText2}</p>
            <Link
              href={paths.metodo}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              {a.methodCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* License */}
      <section className="relative border-t border-border/50 bg-muted/15">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={inView}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{a.licenseTitle}</h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">{a.licenseText}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
              >
                {a.licenseCodeCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CONTENT_LICENSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
              >
                {a.licenseDataCta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-border/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {a.closingText}
            </p>
            <Link
              href="/segnala"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground elev-1 transition-all hover:elev-2 hover:bg-primary/90"
            >
              {a.closingCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
