# KAIZEN — Architecture

## High-Level System Design

```mermaid
flowchart LR
    U["Mobile / Desktop Browser (PWA)"] --> V["Vercel Hobby (Next.js App Router)"]
    V --> SA["Server Actions & Route Handlers"]
    SA --> D["Drizzle ORM + Zod Validation"]
    D --> PG["Supabase PostgreSQL (RLS Enabled)"]
    U --> AUTH["Supabase Auth"]
    U -->|"Compressed WebP (~150 KB)"| ST["Supabase Storage (Private Bucket)"]
    GH["GitHub Actions Cron (every 3-4 days)"] --> V
    V -->|"GET /api/health"| PG
```

---

## Architectural Principles

1. **Mobile-first, gym-ready:** Every logging flow is designed for thumb reach, minimal taps, and spotty gym networks (draft persistence in `localStorage`).
2. **Relational data for analytics:** PostgreSQL + Drizzle ORM handles complex cross-module aggregations (7-day weight averages, muscle-group volume, e1RM progression, streaks) cleanly in SQL instead of brittle client-side loops.
3. **Zero-trust privacy:** Every table uses **Supabase Row Level Security (RLS)** keyed on `auth.uid()`. Progress photos live in a **private** bucket and are only served via short-lived signed URLs.
4. **Server-first rendering:** Next.js Server Components fetch initial dashboard/page data in parallel; Client Components handle interactive logging, timers, charts, and WebP compression.
5. **Strictly $0 / no-card safe:** Avoid heavy background workers, unnecessary paid SDKs, and high-egress raw images.

---

## Repository Structure

```text
kaizen/
├── .github/
│   └── workflows/
│       └── keep-alive.yml        # Prevents Supabase 7-day inactivity pause
├── public/
│   ├── icons/                    # PWA icons (192, 512, maskable)
│   └── manifest.webmanifest      # Standalone PWA config
├── src/
│   ├── app/
│   │   ├── (auth)/               # /login, /signup, auth callback
│   │   ├── (app)/                # Authenticated app shell
│   │   │   ├── page.tsx          # Dashboard (/)
│   │   │   ├── training/         # Workouts, templates, exercises, live logger
│   │   │   ├── nutrition/        # Daily meals, saved foods, macros, water
│   │   │   ├── body/             # Weight, measurements, progress photos
│   │   │   ├── recovery/         # Sleep, fatigue, readiness, rest days
│   │   │   ├── activity/         # Steps, cardio, badminton
│   │   │   ├── analytics/        # Weekly & monthly charts, review cards
│   │   │   ├── goals/            # 16-week cycle, milestones, habits, streaks
│   │   │   └── settings/         # Targets, units, data export, account
│   │   ├── api/
│   │   │   ├── health/route.ts   # Lightweight DB ping for keep-alive cron
│   │   │   └── export/route.ts   # JSON / CSV backup export
│   │   ├── layout.tsx
│   │   └── globals.css           # Tailwind + KAIZEN theme tokens
│   ├── components/
│   │   ├── ui/                   # shadcn/ui primitives
│   │   ├── layout/               # Mobile bottom nav, desktop sidebar, headers
│   │   ├── charts/               # Recharts wrappers with KAIZEN dark styling
│   │   └── modules/              # Feature components per module
│   ├── db/
│   │   ├── index.ts              # Drizzle client
│   │   ├── schema/               # Modular table definitions
│   │   ├── migrations/           # Generated SQL migrations
│   │   └── seed.ts               # Exercise library seed script
│   ├── lib/
│   │   ├── supabase/             # Browser, server & middleware clients
│   │   ├── calculations/         # e1RM, 7-day avg, readiness, consistency
│   │   ├── validation/           # Shared Zod schemas
│   │   ├── image.ts              # Client-side WebP resize & compression
│   │   └── utils.ts
│   └── types/
├── .env.example
├── drizzle.config.ts
├── next.config.ts
└── package.json
```

---

## Core Technical Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| **Auth** | Supabase Auth (`@supabase/ssr`) | Built-in free tier, integrates cleanly with RLS & Storage |
| **DB Access** | Drizzle ORM via server actions | Strong TS safety, lightweight cold starts, SQL-friendly |
| **Mutations** | Next.js Server Actions + Zod | Less boilerplate than manual REST endpoints; validated inputs |
| **Image Uploads** | Direct browser → Supabase Storage (WebP) | Keeps large payloads out of Vercel serverless functions |
| **Units** | Store metric (`kg`, `cm`, `ml`, `km`) internally | Clean single source of truth; convert to `lb`/`in` in UI if toggled |
| **Dates & Timezones** | Store `log_date` as `DATE` (`YYYY-MM-DD`) in user's local timezone | Prevents late-night workouts or meals shifting to the next UTC day |
| **Readiness Score** | Deterministic 0–100 formula | Transparent, tweakable, no AI/API cost |

---

## Optional Zero-Pause Swap (Neon)

If you prefer a database that **never pauses after 7 days of inactivity** (no cron needed):
- Swap **Supabase Postgres → Neon Free** (`1 GB`, scales to zero after 5 min, auto-wakes on request)
- Swap **Supabase Auth → Better Auth / Auth.js** (tables stored in Neon)
- Keep Drizzle schemas nearly identical (100% standard PostgreSQL)
- For progress photos, keep Supabase Storage *just* for its 1 GB free bucket (no card), or use Cloudflare R2 (`10 GB` free, requires payment method on file).
