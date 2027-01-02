# KAIZEN (改善)

**KAIZEN Fitness** — *Continuous Improvement*

> **1% Better. Every Day.**  
> *Train. Nourish. Recover. Repeat.*

A personal, mobile-first fitness & 16-week transformation tracking app built on a **$0 forever, zero-credit-card stack**.

---

## Modules

| Module | What It Tracks |
| --- | --- |
| **Dashboard** | Overall transformation command center (Week X of 16, daily readiness, quick actions) |
| **Training** | Workouts, templates, sets, reps, load, RPE, rest timer, e1RM & PR detection |
| **Nutrition** | Calories, protein/carbs/fat macros, custom/saved foods, hydration |
| **Body** | Daily weight (+ 7-day rolling avg), tape measurements, private progress photos |
| **Recovery** | Sleep duration & quality, soreness, fatigue/readiness, rest days |
| **Activity** | Daily steps, cardio sessions, **badminton** matches/sessions |
| **Analytics** | Weekly & monthly trends, volume, strength curves, adherence & correlations |
| **Goals** | 16-week transformation cycle, milestones, daily habits, streaks & consistency |

---

## $0 Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | Next.js (App Router) + TypeScript | Single codebase, Server Actions, installable PWA |
| **Styling & UI** | Tailwind CSS + shadcn/ui | Matte-black / off-white / crimson design system |
| **Charts** | Recharts | Dark-mode responsive analytics visualizations |
| **ORM & Validation** | Drizzle ORM + Zod | Type-safe SQL queries + strict runtime validation |
| **Database** | Supabase PostgreSQL *(Free)* | 500 MB relational DB for analytics, PRs & rolling averages |
| **Auth** | Supabase Auth *(Free)* | 50k MAU, email/magic-link & OAuth |
| **Photo Storage** | Supabase Storage *(Free)* | 1 GB private bucket (signed URLs) + client-side WebP compression |
| **Hosting** | Vercel *(Hobby)* | Free personal hosting, auto-deploy from GitHub |

> *Alternative:* Swap Supabase → **Neon Free** (1 GB Postgres, never pauses) + **Better Auth / Auth.js** if you want zero inactivity pauses. See [FREE_TIER_GUIDE.md](./FREE_TIER_GUIDE.md).

---

## Documentation

- [ROADMAP.md](./ROADMAP.md) — Full 10-phase implementation plan with deliverables & acceptance criteria
- [ARCHITECTURE.md](./ARCHITECTURE.md) — System architecture, folder structure, security/RLS & PWA decisions
- [DATABASE.md](./DATABASE.md) — Complete PostgreSQL schema, relationships, indexes & key queries
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Brand identity, colors, typography, layout shell & chart rules
- [FREE_TIER_GUIDE.md](./FREE_TIER_GUIDE.md) — $0 guardrails, WebP compression, keep-alive cron & backup plan
- [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) — 5-minute Supabase Free + Vercel Hobby deployment checklist

---

## Visual Identity

- **Background:** Matte Black (`#0A0A0A` / `#111111`)
- **Foreground:** Off-White (`#F5F5F0`)
- **Accent:** Subtle Crimson Red (`#DC2626`)
- **Typography:** Bold modern sans-serif (`Inter` / `Geist`) with `tabular-nums` for metrics

> **Branding note:** *Kaizen* is an established Japanese word and philosophy. If you ever publish this commercially, check existing fitness brands and trademark availability first.

---

## Status

- **Phase 0 (Docs & Planning):** Complete
- **Phase 1 (Foundation & Repo Scaffolding):** Complete — Next.js App Router, TypeScript, Tailwind v4, KAIZEN theme tokens, PWA manifest & icons, desktop sidebar + mobile bottom nav, and all 9 routes
- **Phase 2 (Database, Auth & $0 Infrastructure):** Code complete — 20-table Drizzle schema & initial migration, `src/db/rls.sql`, exercise seed script, Supabase Auth (`/login`, `/signup`, `/auth/callback`, `/auth/signout`, `src/proxy.ts`), `/api/health`, keep-alive GitHub Action, `.env.example` & `SUPABASE_SETUP.md`
- **Next up:** Connect your free Supabase + Vercel keys, then start **Phase 3 — 16-Week Cycle & Goals Module**