# Segno

[![CI](https://github.com/Relatronica/Segno/actions/workflows/ci.yml/badge.svg)](https://github.com/Relatronica/Segno/actions/workflows/ci.yml)
[![Code: AGPL-3.0](https://img.shields.io/badge/code-AGPL--3.0-blue.svg)](LICENSE)
[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT)

A public system for sourced systemic timelines of complex subjects.

Segno places verifiable events on domain-specific timelines. It covers AI evolution, cybersecurity, data centres, and work and automation, with the same engine, shared source discipline and dedicated lenses for each domain.

Site: [segno.app](https://segno.app) · A [Relatronica](https://relatronica.com) project

## Pages

| Route | What it does |
| --- | --- |
| `/` | Home: the thesis, plus numbers read from the timeline dataset |
| `/lab` | Registry of available timelines |
| `/timeline` | AI evolution: one axis, six lenses (models, research, capabilities, business, culture, policy) |
| `/t/<slug>` | A domain-specific timeline such as cybersecurity, data centres, or work and automation |
| `/segnala` | Errors, missing sources, contributions |
| `/chi-siamo` | Project identity, method, independence and licensing |
| `/redazione` | Candidate queue (protected, not indexed) |

Italian and English switch from the navbar.

## Data

The flagship AI data lives in `lib/data/trasparenza.ts`, while additional timelines keep their domain data and ontology under `lib/data/` and `specs/`:

- one unified theme, "AI evolution" (`unifiedTheme` in [lib/data/trasparenza.ts](lib/data/trasparenza.ts))
- six lenses in reading order — models, research, capabilities, business, culture, policy
- actors, people and events, each with a mandatory `sourceUrl`
- events can be points or intervals: an interval's `date` is its start and an optional end date marks its close; an interval without an end date is ongoing
- `getHomeSnapshot()` counts events, actors, the year range and unique sources — used by the homepage and the Open Graph image

The shared timeline chart draws intervals as lane bars and points as markers. The work and automation timeline uses intervals for sourced technology and sector phases, and points for company announcements and public statements. Its global view keeps jurisdiction-specific laws and agreements identified as such; an empty initial data set is intentional until sourced records are curated.

Numbers on the homepage are not copy: add an event and they update by themselves.

## Editorial pipeline

`lib/pipeline/` discovers items from timeline-specific RSS feeds on allowlisted hosts (`lib/pipeline/profiles.ts`, `lib/pipeline/sources.ts`). Each registered timeline has its own discovery profile and stores candidates and automatic signals under its timeline id.

Two streams:

- **Automatic signals.** A headline naming a tracked person becomes an entry in the automatic log. It has no quote, so it carries no tone and stays out of the tone curve: the tone of a headline is not the position of the person it names. Editors can hide the item or promote it into the queue.
- **Editorial queue.** Other candidates stay `pending`. Publishing requires a quote: only that quote becomes a point on the curve.

The workflow `.github/workflows/pipeline-discover.yml` calls `POST /api/pipeline/discover` for each configured timeline once a day (06:30 UTC). Editors can run the same scan manually from `/redazione`. New items remain in that timeline's editorial queue or automatic diary; the scan does not publish queue candidates or assign sentiment automatically.

- Store: Netlify Blobs in production, `.data/pipeline-store.json` locally (`candidates` and `signals`)
- UI: `/redazione` behind `PIPELINE_SECRET`
- The timeline merges curated events, published pins and automatic signals

## Development

```bash
npm install
npm run dev
```

Other scripts: `npm run lint`, `npm run type-check`, `npm run build`.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph (defaults to `https://segno.app`) |
| `RESEND_API_KEY` | `/segnala` form |
| `CONTACT_TO_EMAIL` | Where reports are delivered |
| `CONTACT_FROM_EMAIL` | Resend sender |
| `PIPELINE_SECRET` | Newsroom auth and `/api/pipeline/*` |

## SEO

- Metadata and copy in `lib/seo.ts`
- `app/opengraph-image.tsx` renders the 1200×630 card with the timeline numbers
- `app/sitemap.ts` and `app/robots.ts` (newsroom and `/api/` are excluded)
- JSON-LD: `WebSite` + `Organization` in the layout, `Dataset` on the homepage

For a domain other than segno.app, set `NEXT_PUBLIC_SITE_URL`.

## License

This repository ships code and content under two different licenses.

| What | Where | License |
| --- | --- | --- |
| Code | `app/`, `components/`, `lib/pipeline/`, `lib/trasparenza/`, `store/` | [AGPL-3.0-or-later](LICENSE) |
| Data and text | `lib/data/`, `lib/i18n/`, `lib/seo.ts`, `public/` | [CC BY 4.0](LICENSE-CONTENT) |

**Code.** Anyone who puts a modified version of Segno online must publish its source: that is the network clause of the AGPL (§13), and it is why the license is this one and not a permissive one. The repository link is in the footer and in the "Open code and data" section of `/chi-siamo`.

**Data.** Newsrooms, researchers and public bodies can reuse events, quotes and tone analysis even in commercial settings, with no copyleft obligation: just credit the project, link the source of each data point, and cite the license. Quotes remain the property of whoever said them.

Edge cases and details in [LICENSE-CONTENT](LICENSE-CONTENT). To contribute, see [CONTRIBUTING.md](CONTRIBUTING.md); for security issues, [SECURITY.md](SECURITY.md).

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Zustand, Resend, Netlify Blobs.
