# KAIZEN — $0 Free-Tier Survival Guide

This project is designed to run at **$0/month permanently** with **no credit card required** and **no surprise bills**.

---

## Free-Tier Stack & Limits

| Service | Plan | Included Free | Card Required? | Over-Limit Behavior |
| --- | --- | --- | --- | --- |
| **Vercel** | Hobby | 100 GB transfer, 1M CDN reqs, 1M function calls, 4 hrs CPU/mo | No | Pauses until next cycle (personal/non-commercial only) |
| **Supabase** | Free | 500 MB DB, 1 GB Storage, 50k MAU Auth, 5 GB egress, 2 active projects | No | Pauses after 7 days inactivity; Fair Use blocks on overages |
| **GitHub** | Free | Public/private repo + 2,000 Actions mins/mo (free unlimited on public repos) | No | N/A |

---

## 1. Preventing Supabase's 7-Day Inactivity Pause

Supabase pauses free-tier databases after **7 consecutive days of inactivity**. Your data is safe, but the app stops responding until manually resumed.

**Fix:** Add a lightweight `/api/health` endpoint that runs `SELECT 1` (or reads a tiny public-safe/service ping) and trigger it every 3 days via GitHub Actions:

```yaml
# .github/workflows/keep-alive.yml
name: Keep Supabase Awake
on:
  schedule:
    - cron: "0 6 */3 * *" # Every 3 days at 06:00 UTC
  workflow_dispatch:

jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping KAIZEN health endpoint
        run: curl -fsS "${{ secrets.KAIZEN_HEALTH_URL }}"
```

> **Note:** Set `KAIZEN_HEALTH_URL` to `https://<your-app>.vercel.app/api/health` in GitHub Repo → Settings → Secrets and variables → Actions.

---

## 2. Keeping Progress Photos Inside 1 GB Forever

Raw phone photos are 3–6 MB each (~200 photos would fill 1 GB).

**Mandatory upload rule:** Compress every image **in the browser before upload** (`src/lib/image.ts`):
- Resize longest side to **`1200px`**
- Convert to **`image/webp`** at quality **`0.78`**
- Target size: **`100–200 KB`** per image
- Strip EXIF/GPS metadata automatically (canvas re-encode removes location data!)

**Result:**
- `1 GB` holds **~5,000 to 10,000 progress photos**
- Weekly photo uploads (3 angles/week × 16 weeks = 48 photos) use **< 10 MB per 16-week cycle**
- Egress stays tiny even when browsing comparisons frequently

---

## 3. Private Storage Bucket Rules (Supabase)

- Bucket name: `progress-photos` (**Public = OFF**)
- Path pattern: `{user_id}/{YYYY-MM-DD}/{angle}-{uuid}.webp`
- RLS policy checks `(storage.foldername(name))[1] = auth.uid()::text`
- Render photos using **signed URLs** (e.g., 1-hour expiry)
- When deleting a progress photo record, **always delete the Storage object too**

---

## 4. Avoiding Surprise Bills (Why Not AWS Amplify)

- **Vercel Hobby** and **Supabase Free** do **not** ask for a credit card — you cannot accidentally accrue a bill.
- **AWS Amplify** requires a credit card and makes it easier to incur accidental charges across connected services (CloudWatch logs, S3 egress, DynamoDB, or expiring 6–12 month free-tier credits).

---

## 5. Free Backups & Zero Lock-In

Free plans do **not** include automatic point-in-time backups. Protect your transformation history:
1. Built-in **Export All Data (JSON)** and **CSV export** in `/settings` (Phase 10).
2. Monthly manual `pg_dump` saved locally or in Google Drive:
   ```bash
   pg_dump "$DATABASE_URL" --no-owner --no-privileges -f "kaizen-backup-$(date +%F).sql"
   ```

---

## 6. When You'd Ever Need to Upgrade

You only outgrow this stack if:
- You turn KAIZEN into a **paid/commercial** product (Vercel Hobby forbids commercial use → move to Vercel Pro or Cloudflare)
- You onboard hundreds of active users uploading photos daily
- You want automatic managed daily backups or zero cold starts
