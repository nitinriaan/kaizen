# KAIZEN — 10-Phase Build Roadmap

**Philosophy:** Ship a usable slice every phase. Keep every phase small, testable, and strictly inside the **$0 / no-card** free tier.

---

## Overview

| Phase | Name | Primary Outcome |
| --- | --- | --- |
| **1** | Foundation & Repo Scaffolding | Runnable Next.js PWA shell with KAIZEN theme & 8 routes |
| **2** | Database, Auth & $0 Infra | Live Vercel + Supabase setup, Drizzle schema, RLS, keep-alive cron |
| **3** | 16-Week Cycle & Goals | Cycle setup, daily targets, milestones, habits & streaks |
| **4** | Training Module | Exercise library, templates, live workout logger, PRs & e1RM |
| **5** | Nutrition Module | Meals, saved/custom foods, calories/macros, water tracking |
| **6** | Body Module | Daily weight + 7-day avg, measurements, WebP private progress photos |
| **7** | Recovery & Activity Modules | Sleep/fatigue/rest + steps, cardio & badminton tracking |
| **8** | Command Dashboard | Unified daily hub aggregating all modules + quick-log actions |
| **9** | Analytics Module | Weekly & monthly charts, muscle volume, strength & correlations |
| **10** | Polish, Offline, Backups & Launch | PWA offline resilience, exports, accessibility, QA & hardening |

---

## Phase 1 — Foundation & Repo Scaffolding

**Goal:** Set up the codebase, design tokens, and mobile-first navigation shell.

### Deliverables
- Initialize Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Configure ESLint, Prettier, `tsconfig` strict mode, and Zod
- Add KAIZEN design tokens from [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) (matte black, off-white, subtle red, `tabular-nums`)
- Build responsive app shell:
  - Mobile bottom navigation bar (5 primary tabs + "More" drawer for remaining modules)
  - Desktop left sidebar listing all 8 modules
- Add PWA `manifest.webmanifest`, app icons (KAIZEN / 改善), and dark theme metadata
- Create clean placeholder routes for `/`, `/training`, `/nutrition`, `/body`, `/recovery`, `/activity`, `/analytics`, `/goals`, `/settings`

### Done When
- `npm run build` and `npm run lint` pass with zero errors
- App renders crisply at `375px` (phone) and `1440px` (desktop)
- Can be added to a phone home screen as a standalone PWA

---

## Phase 2 — Database, Auth & $0 Infrastructure

**Goal:** Wire up persistent PostgreSQL, private authentication, automated deploys, and $0 guardrails.

### Deliverables
- Create Supabase Free project (no credit card) + configure private `progress-photos` Storage bucket
- Set up Drizzle ORM (`drizzle.config.ts`, schema modules, initial SQL migration)
- Implement core tables from [DATABASE.md](./DATABASE.md) (`profiles`, `cycles`, `daily_targets`, etc.)
- Enable **Row Level Security (RLS)** on every user table and storage bucket policy
- Implement Supabase Auth (sign up, login, logout, session middleware, protected routes)
- Add `.env.example` (never commit real secrets)
- Connect GitHub repo (`nitinriaan/kaizen`) to **Vercel Hobby** for auto-deploys & preview URLs
- Add `.github/workflows/keep-alive.yml` to ping Supabase every 3–4 days (prevents 7-day free-tier pause)

### Done When
- A new user can sign up, sign in, and stay logged in on the deployed Vercel URL
- RLS blocks cross-user reads/writes (verified with a second test account)
- Deployment + keep-alive health route (`/api/health`) return `200 OK`

---

## Phase 3 — 16-Week Cycle & Goals Module

**Goal:** Anchor the entire app around the 16-week transformation cycle and daily "1% Better" consistency.

### Deliverables
- Onboarding / Settings flow to create or edit a **16-Week Cycle** (name, start date, auto-calculated end date, starting weight, goal weight, body composition goal)
- Daily target configuration:
  - Calories, protein (g), carbs (g), fat (g), water (L)
  - Daily steps, weekly workouts, weekly badminton/cardio minutes, sleep hours
- **Goals Module (`/goals`)**:
  - Milestone tracker (e.g., Week 4 checkpoint, target waist, target lift PR, target weight)
  - Daily non-negotiable habits checklist (e.g., hit protein, 10k steps, 7.5h sleep, log weight)
  - Streak calculator + consistency percentage (`days hit / days elapsed`)
  - 16-week visual progress grid (112-day heatmap / week-by-week blocks)

### Done When
- App knows exactly what "Day X / Week Y of 16" you are on
- Completing daily habits persists and updates streaks & consistency score live

---

## Phase 4 — Training Module (Workouts & Strength)

**Goal:** Fast, one-handed gym logging with automatic progressive overload tracking.

### Deliverables
- Pre-seeded **Exercise Library** (~60–80 core compound & isolation lifts tagged by primary/secondary muscle group and equipment) + ability to create custom exercises
- **Workout Templates** (e.g., Push, Pull, Legs, Upper, Lower, Full Body) with target sets & rep ranges
- **Live Workout Logger**:
  - Start from template or empty session
  - Log weight, reps, set type (`warmup` / `working` / `drop` / `failure`), and optional RPE
  - Inline display of **previous session's numbers** for every exercise
  - Built-in **rest timer** (30s / 60s / 90s / 120s / 180s) with visual progress ring + sound/vibration cue
  - Reorder, add, or swap exercises mid-workout
  - Edit or delete past workouts
- **Automatic Metrics**:
  - Estimated 1RM (Epley formula: `weight × (1 + reps / 30)`)
  - Automatic **PR badge** detection (weight PR, rep PR, e1RM PR, volume PR)
  - Total session volume (`Σ weight × reps`) and duration

### Done When
- You can complete a real 45–60 min workout on your phone in under 20 seconds per set
- PRs are flagged automatically and previous numbers pre-fill accurately

---

## Phase 5 — Nutrition Module (Calories & Macros)

**Goal:** Frictionless daily meal logging tuned for repeating home-cooked meals.

### Deliverables
- Daily date switcher (today, yesterday, any past date)
- Summary header: Calories remaining, Protein / Carbs / Fat progress bars, Water intake counter (`+250ml` / `+500ml` buttons)
- Meal buckets: **Breakfast, Lunch, Dinner, Snacks**
- **Saved / Custom Foods Library** (with serving size, unit, kcal, P/C/F — reusable for staples like eggs, whey, chicken, dal, rice, paneer, roti, oats, curd)
- **Quick-Add** calories/macros entry for eating out without creating a food item
- **Meal Templates / Combo Presets** (e.g., "Post-Workout Shake", "Regular Lunch")
- **Copy Yesterday / Copy Meal** one-tap shortcut
- Macro target adherence indicator (`within ±5%`, under, over)

### Done When
- Logging a full day of repeating meals takes under 60 seconds
- Totals recalculate instantly and feed into Dashboard & Goals

---

## Phase 6 — Body Module (Weight, Measurements & Photos)

**Goal:** Track true fat-loss/recomp trends without getting fooled by daily water fluctuations.

### Deliverables
- **Daily Weight Log** (kg/lb toggle in Settings, optional time/fasted flag, note)
- **7-day rolling average** + weekly rate of change (`kg/week`)
- **Body Measurements** (periodic log: neck, shoulders, chest, waist, navel, hips, left/right arm, left/right thigh, calf, optional body-fat %)
- **Private Progress Photos**:
  - Angles: Front, Side, Back (+ optional custom pose)
  - **Client-side WebP compression** (`max 1200px`, quality `0.78`, target `100–200 KB`) before upload
  - Upload to **private Supabase Storage bucket** (`{user_id}/{date}/{angle}.webp`)
  - Render exclusively via short-lived **signed URLs** (never public URLs)
  - **Side-by-side comparison view** (e.g., Week 1 vs Week 8 vs Week 16)
  - Delete photo cleanly removes both DB row and Storage object

### Done When
- A 5 MB phone photo compresses to ~150 KB and uploads securely in ~1–2 seconds
- Progress photos are completely inaccessible without an authenticated session
- Comparison view works smoothly on mobile touchscreens

---

## Phase 7 — Recovery & Activity Modules

**Goal:** Capture the other half of transformation — sleep, fatigue, steps, cardio, and badminton.

### Deliverables
- **Recovery Module (`/recovery`)**:
  - Sleep hours, bedtime/wake time (optional), sleep quality (1–5)
  - Fatigue, stress, and muscle soreness ratings (1–5)
  - Computed **Daily Readiness Score (0–100)** with simple transparent formula
  - Rest-day toggle + mobility/stretching notes
- **Activity Module (`/activity`)**:
  - Daily **steps** log with progress bar against target
  - **Cardio sessions** (walking, running, cycling, HIIT, incline treadmill) with duration, distance, avg HR (optional), perceived effort, est. calories
  - **Badminton session logger** (singles/doubles, duration, intensity 1–5, games played/won optional, court/opponent note, est. calories)
  - Weekly active minutes breakdown (cardio vs badminton)

### Done When
- Daily sleep, readiness, steps, cardio, and badminton sessions log in seconds
- Weekly activity volume & rest days reflect cleanly in Dashboard & Analytics

---

## Phase 8 — Command Dashboard (Overall Transformation)

**Goal:** Turn all 7 tracking modules into one scannable, motivating daily command center.

### Deliverables
- Hero status bar: **KAIZEN · Week X of 16 · Day Y/112** + current cycle progress bar + tagline micro-copy
- Today's at-a-glance cards:
  - **Training:** Scheduled/completed status, last session, today's volume or PR highlight
  - **Nutrition:** Calories left + P/C/F mini bars + water level
  - **Body:** Latest weight vs 7-day avg + delta from Day 1
  - **Recovery:** Sleep hours + Readiness score chip (Green / Amber / Red)
  - **Activity:** Steps ring + cardio/badminton minutes today
  - **Goals:** Daily habits X/N + active streak count
- **One-tap Quick Action bar** (`Log Workout`, `Add Meal`, `Weigh In`, `Log Sleep`, `Add Badminton`)
- Subtle daily "1% Win" summary showing what pushed the needle today
- Strict mobile-first viewport hierarchy (zero clutter, high contrast, matte black + red accents)

### Done When
- Opening the app immediately tells you where you stand today and what's left to do
- All dashboard cards load fast via parallel server queries

---

## Phase 9 — Analytics Module (Weekly & Monthly Progress)

**Goal:** Surface real patterns across your 16-week transformation using clean Recharts visualizations.

### Deliverables
- Date range selector: `7D`, `30D`, `90D`, `16-Week Cycle`, `All`
- Charts:
  1. **Weight Trend:** Raw daily points + smooth **7-day rolling average** + goal trajectory line
  2. **Body Measurements:** Multi-line chart (waist vs chest vs arms/thighs)
  3. **Strength Progression:** Select any exercise → plot **e1RM** & top working weight over time
  4. **Weekly Training Volume:** Bar chart stacked or filtered by muscle group
  5. **Nutrition Adherence:** Daily calories vs target + average protein g/day
  6. **Recovery & Correlation:** Sleep hours & readiness vs workout volume / PR days
  7. **Activity Breakdown:** Weekly steps trend + cardio vs badminton minutes
- **Weekly KAIZEN Review Card** (auto-generated summary comparing this week vs last week: avg weight Δ, workouts done, avg calories/protein, avg sleep, total steps, badminton hrs, PR count)

### Done When
- Every chart handles sparse/empty states gracefully with zero layout shift
- Date filters update all visuals cleanly and quickly on mobile

---

## Phase 10 — Polish, Offline Resilience, Backups & Launch

**Goal:** Make KAIZEN rock-solid, trustworthy with your data, and effortless to use every single day.

### Deliverables
- **PWA & Offline Resilience:**
  - Service worker caches app shell & static assets
  - Draft workout state persisted in `localStorage` so closing the browser mid-set never loses data
  - Optimistic UI feedback & clear retry state on spotty gym Wi-Fi
- **Data Ownership & Backups:**
  - One-click **Export All Data (JSON)** and **CSV exports** (workouts, nutrition, body, recovery, activity) from `/settings`
  - Documented `pg_dump` backup command
- **Quality & Hardening:**
  - Loading skeletons, helpful empty states, and error boundaries on every route
  - Keyboard-friendly forms & accessibility pass (focus states, contrast ratios, ARIA labels)
  - Verify RLS policies, input validation (Zod), and env/secret hygiene
  - Performance & Lighthouse audit (Performance, Accessibility, Best Practices, PWA)
  - Real-device QA pass (iOS Safari + Android Chrome)
- **Optional Future Check:** Trademark/brand availability check if you ever decide to release KAIZEN publicly

### Done When
- Zero console errors, zero TypeScript warnings, clean Lighthouse scores
- Full personal data export works end-to-end
- You can rely on KAIZEN daily for an entire 16-week cycle at **$0/month**

---

## Suggested Pace

Building solo in spare time, expect **1–2 phases per week** for a steady **5–10 week build** — or start using the app for real right after **Phase 4** while building Phases 5–10 alongside your actual 16-week transformation.
