# dapravibecode.com.br — Requirements & Operating Manual

> **For Claude Code.** This file is the source of truth for building and maintaining the site.
> Read it fully before any task. When in doubt, follow the Editorial Rubric and Non-Goals.

(Cópia do arquivo original em ~/Downloads/REQUIREMENTS.md — mantida no repo como fonte da verdade.
Conteúdo completo abaixo.)

---

## 1. What this is

**"Dá pra Vibecode?"** is a Brazilian leaderboard of SaaS products, each with a verdict on whether
an AI-assisted developer ("vibecoder") could replace it with a weekend of prompting:

- **DÁ** — yes, replaceable with a prompt and an afternoon
- **QUASE** — the core is replaceable; something real remains (network, deliverability, scale)
- **NÃO DÁ** — a genuine moat exists, almost always **regulatory or infrastructural, not software**

It is an open, self-aware fork of [canivibecodeit.com](https://canivibecodeit.com).
**Entry #000 of the leaderboard is the site itself** ("vibecodado do canivibecodeit.com — VEREDITO: DÁ").
This meta-joke is a permanent, protected feature. Never remove it. Always credit the original in the footer.

**Core thesis (drives all content):** in the US, verdicts depend on software difficulty.
In Brazil, verdicts depend on **moats that cannot be prompted**: NF-e/NFS-e emission (SEFAZ),
Pix/payment processing (Banco Central licensing), official WhatsApp Business API (Meta BSP contracts),
Open Finance connections, and physical/commercial networks. Knowing where that line passes is the product.

**Business intent:** distribution/brand asset, not a revenue startup. Optimize for shareability and
programmatic SEO, not monetization. Sponsor cards may come later (v3).

## 2. Tech stack (fixed decisions — do not relitigate)

| Layer | Choice |
|---|---|
| Framework | Astro (latest), static output |
| Content | Astro Content Collections — one JSON file per app in `src/content/apps/` |
| Styling | Vanilla CSS with design tokens. No Tailwind. |
| Icons | Lucide via `@lucide/astro` (static SVG at build) |
| Hosting | Cloudflare Pages |
| Votes | Cloudflare Pages Function + KV (`/api/vote`), 1 vote/app/24h per IP |
| Analytics | Cloudflare Web Analytics |
| Repo | GitHub, public; submissions as PRs |
| Domain | dapravibecode.com.br (Registro.br) |

**Explicitly rejected:** React SPA, any database, user accounts, CMS, Tailwind, Next.js.

## 3. Data model

Each app: `src/content/apps/{slug}.json` with fields
name, slug, category, priceBRL, priceModel (monthly|fee), verdict (sim|quase|nao),
moats[] (nfe|pix|whatsapp|openfinance|rede), note (≤110 chars PT-BR), longTake,
seedVotes, addedAt, priceCheckedAt, sources[].

Moat taxonomy and categories are closed lists in `src/data/moats.ts` and `src/data/categories.ts`.

## 4. Pages & routes

`/` leaderboard · `/app/{slug}` SEO core · `/sobre` · `/submeter` · `/api/vote` ·
sitemap/robots (RSS in v1.1).

SEO: title `Dá pra vibecode o {Name}? Veredito: {DÁ|QUASE|NÃO DÁ}`; meta description = note + price;
build-time OG image per app; JSON-LD ItemList on `/`, FAQPage on app pages; `lang="pt-BR"`.

## 5. Design system (port from v1 — do not redesign)

Tokens in `src/styles/global.css` (--bg #07110d, --yellow #ffd200, --pix #32bcad, --red #ff5e6c etc.).
Archivo 700–900 display, JetBrains Mono body, dark only, yellow ticker with reduced-motion fallback.
Lighthouse ≥ 95 ×4; zero client JS on app pages except the vote button.

## 6. Editorial rubric

1. License/registration required (BC, SEFAZ, Meta BSP, Open Finance)? → NÃO DÁ + moat tag.
2. Network/accumulated asset as core value? → NÃO DÁ (or QUASE if single-tenant covers most use).
3. CRUD + UI + one API? → DÁ.
4. In between → QUASE; note must say what remains hard.

Voice: PT-BR, informal but precise, funny but never wrong. One joke per note max.
"Respect the moat" — never insult the SaaS.

## 7. Maintenance playbooks

Add app → JSON + verified price + rubric + house voice + build check + conventional commit.
Verdict change → commit body reasoning + CHANGELOG "Vereditos revisados".
Monthly price sweep → re-verify prices > 60 days old + refresh `src/data/fx.ts`.
**Never:** delete entry #000, remove the canivibecodeit.com credit, add cookie-banner tracking,
add paid build dependencies, or change published slugs.

## 8. Milestones

v1: `/` + `/app/{slug}` (30 apps), votes API, OG images, sitemap/robots/JSON-LD, deploy.
v1.1: /sobre, /submeter, RSS, CHANGELOG, PR template. v2: category pages, veredito da semana,
share buttons. v3: sponsor card, /es/.

## 9. Definition of done

Build passes with zero warnings; schema validation passes; Lighthouse ≥ 95 ×4;
all copy PT-BR house voice; no emojis in UI; conventional commits; this document wins conflicts.
