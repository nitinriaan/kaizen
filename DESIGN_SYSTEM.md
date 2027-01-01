# KAIZEN — Design System

## Brand Identity

- **App Name:** KAIZEN (改善)
- **Brand:** KAIZEN Fitness
- **Primary Tagline:** *1% Better. Every Day.*
- **Mantra:** *Train. Nourish. Recover. Repeat.*
- **Tone:** Calm, disciplined, razor-sharp, zero hype or clutter.

---

## Color Tokens

Matte black canvas, warm off-white typography, subtle crimson accent used with restraint (never noisy neon).

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#0A0A0A` | Primary app background (matte black) |
| `--bg-surface` | `#121212` | Cards, panels, modals |
| `--bg-elevated` | `#1A1A1A` | Hover states, inputs, active tabs |
| `--border-subtle` | `#262626` | Hairline dividers & card borders |
| `--border-strong` | `#3A3A3A` | Focus rings, selected items |
| `--text-primary` | `#F5F5F0` | Primary text & KPIs (off-white) |
| `--text-secondary` | `#A3A39E` | Labels, timestamps, subtitles |
| `--text-muted` | `#6B6B66` | Placeholders, disabled text |
| `--accent-red` | `#DC2626` | Brand mark, primary CTAs, active indicator, PR badges |
| `--accent-red-soft` | `rgba(220, 38, 38, 0.14)` | Subtle pill backgrounds & highlights |
| `--status-success` | `#22C55E` | Targets hit, green readiness, streaks |
| `--status-warning` | `#F59E0B` | Amber readiness, slight over/under |
| `--status-danger` | `#EF4444` | Missed critical target, red readiness, destructive actions |

### Accent Discipline Rule
Use **red sparingly** (< 5–10% of any screen): the dot/kanji in `KAIZEN.`, primary action button, active nav state, key trend line, and PR highlights. Everything else stays matte black, charcoal, and off-white.

---

## Typography

- **Primary Font:** `Inter` or `Geist` (loaded via `next/font/google`)
- **Numbers:** Apply `font-variant-numeric: tabular-nums` to **every** weight, rep, calorie, macro, timer, percentage, and chart axis so digits never jitter when updating.
- **Scale:**
  - Brand wordmark: `700` bold, tight tracking (`-0.04em`), subtle `改善` beside or beneath
  - Page titles: `24px–28px`, `700`
  - KPI hero values: `28px–36px`, `700`, `tabular-nums`
  - Card titles: `13px–14px`, `600`, uppercase optional with `0.06em` tracking
  - Body / inputs: `14px–16px` (`16px` minimum on mobile inputs to prevent iOS auto-zoom)
  - Micro labels: `11px–12px`, `--text-secondary`

---

## Navigation Shell

- **Mobile (`< 768px`):**
  - Sticky bottom nav (5 items): **Dashboard**, **Training**, **Nutrition**, **Body**, **More** (drawer with Recovery, Activity, Analytics, Goals, Settings)
  - Primary tap targets: minimum `44px × 44px`
  - Safe-area bottom padding (`env(safe-area-inset-bottom)`)
- **Desktop (`>= 768px`):**
  - Fixed matte-black left sidebar (`240px`) displaying `KAIZEN. 改善`, all 8 modules, active Week X/16 mini-pill, and Settings/Profile at the bottom
  - Clean `max-w-6xl` content container with generous breathing room

---

## Charts & Data Visualization (Recharts)

- **Gridlines:** Ultra-subtle `#1F1F1F`, horizontal only
- **Primary line / bar:** `#DC2626` (brand crimson) or `#F5F5F0` (off-white)
- **Secondary / rolling average:** `#F5F5F0` solid over muted `#52524E` raw daily points
- **Tooltips:** `#1A1A1A` background, `1px solid #262626`, off-white text, `tabular-nums`
- **No heavy shadows or rainbow palettes** — stick to monochrome + 1 accent + semantic status when needed
