# KAIZEN — 5-Minute $0 Setup Guide (Supabase + Vercel)

No credit card is required for any step below.

---

## 1. Create a Free Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in with GitHub.
2. Click **New Project**:
   - Name: `kaizen`
   - Region: choose the closest region (e.g., **Mumbai / ap-south-1**)
   - Plan: **Free ($0/month)**
3. Save the database password somewhere safe.

---

## 2. Copy Your Keys into `.env.local`

Copy `.env.example` to `.env.local` and fill in:

1. **Project Settings → API**
   - `NEXT_PUBLIC_SUPABASE_URL` → Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → `anon` `public` key
2. **Project Settings → Database → Connection string → URI**
   - Choose **Transaction pooler (port 6543)**
   - Paste into `DATABASE_URL` (replace `[YOUR-PASSWORD]` with your DB password)

---

## 3. Apply Schema, RLS Policies & Exercise Seed

Run locally:

```bash
npm run db:migrate
```

Then open **Supabase Dashboard → SQL Editor**, paste the entire contents of **`src/db/rls.sql`**, and click **Run**.

This creates:
- FK from `profiles.id` → `auth.users(id)`
- Automatic `handle_new_user()` signup trigger (creates `profiles` + default `daily_targets`)
- Row Level Security (RLS) on **all 20 tables**
- Private **`progress-photos`** bucket (`2 MB` file cap, WebP/JPEG/PNG, per-user folder RLS)

Finally, seed the starter exercise library (53 core compound & isolation lifts):

```bash
npm run db:seed
```

---

## 4. Deploy to Vercel Hobby ($0 Forever)

1. Go to [vercel.com](https://vercel.com) → **Add New → Project**.
2. Import **`nitinriaan/kaizen`**.
3. Add the same 3 environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `DATABASE_URL`
4. Click **Deploy**.
5. In **Supabase → Authentication → URL Configuration**:
   - Set **Site URL** to `https://<your-app>.vercel.app`
   - Add Redirect URL: `https://<your-app>.vercel.app/auth/callback`

---

## 5. Turn On the 7-Day Pause Keep-Alive

In GitHub (**`nitinriaan/kaizen` → Settings → Secrets and variables → Actions**), add:
- `KAIZEN_HEALTH_URL` = `https://<your-app>.vercel.app/api/health`
- *(Optional)* `KAIZEN_HEALTH_SECRET` = any random string (set the same value in Vercel if you want `/api/health` protected)

The workflow `.github/workflows/keep-alive.yml` will ping your database every **3 days** so Supabase never pauses your free project during rest weeks or travel.
