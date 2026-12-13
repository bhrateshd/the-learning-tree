# The Learning Tree

A complete, production-ready website for **selling technology courses and
content**, built with **Next.js 16 (App Router) + React 19 + Tailwind CSS 4
+ MDX**, ready to deploy on **Vercel (free tier)**.

- 📚 Free curriculum (MDX-powered lessons, e.g. Linux fundamentals)
- 💳 Stripe Checkout integration, paused while all courses are free
- 🔐 Optional member accounts via **Supabase Auth**, with email confirmation, password recovery and server-verified sessions
- 📥 Free downloadable resources (cheat sheets, templates)
- Interview practice at `/interview-questions`: each page has a linked index and numbered questions with visible source answers, formatted tables, commands and illustrations. To rebuild the checked-in bank from the authorized collection, run `node scripts/import-interviews.mjs "<source directory>"`. The deployed website does not need the original folder. Prompts without source answers are labeled rather than filled with invented answers.
- 🧩 Pages: Home, Pricing, Premium, Resources, Login, Signup, Dashboard,
  Admin, Contact, Privacy, Terms, 404
- 💾 No database required to run; no secrets in the repo

---

## 1. Requirements

- **Node.js 22+** (production builds use webpack)
- npm 10+

## 2. Run locally

```bash
npm install
cp .env.example .env.local   # fill in optional keys (see below)
npm run dev                  # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## 3. Project structure

```
app/
  page.tsx                  # Home
  pricing/page.tsx          # Plans + Stripe checkout buttons
  premium/page.tsx          # Premium benefits
  resources/page.tsx        # Downloadable resources
  login/page.tsx            # Supabase email sign-in
  signup/page.tsx           # Supabase email sign-up
  dashboard/page.tsx        # Member dashboard
  admin/page.tsx            # Admin scaffold
  contact/ privacy/ terms/  # Info pages
  checkout/success/         # Stripe success redirect
  checkout/cancel/          # Stripe cancel redirect
  api/checkout/route.ts     # Creates Stripe Checkout Sessions
  learn/linux/...           # Course pages (MDX)
components/                 # SiteHeader, SiteFooter, CheckoutButton
content/                    # MDX lesson content
lib/plans.ts                # Pricing plans + Stripe env keys
lib/auth.ts                 # Server-side Supabase Auth client
public/downloads/           # Free downloadable files
.env.example                # All supported environment variables
```

## 4. Take payments (Stripe) — what you must connect

The site is fully usable without payment keys; the checkout buttons will
show a clear "not configured" error until you add them.

1. Create a [Stripe](https://dashboard.stripe.com/register) account
   (test mode is free).
2. In **Products**, create a product per paid plan and note each
   **Price ID** (`price_...`). The plans in `lib/plans.ts` map to:
   - `STRIPE_PRICE_PREMIUM_MONTHLY` (recurring monthly, subscription)
   - `STRIPE_PRICE_PREMIUM_YEARLY` (recurring yearly, subscription)
   - `STRIPE_PRICE_LIFETIME` (one-time, payment)
3. Copy your **Secret key** (`sk_...`) from **Developers → API keys**.
4. Set env vars (locally in `.env.local`, in Vercel in Project Settings):
   ```
   STRIPE_SECRET_KEY=sk_...
   STRIPE_PRICE_PREMIUM_MONTHLY=price_...
   STRIPE_PRICE_PREMIUM_YEARLY=price_...
   STRIPE_PRICE_LIFETIME=price_...
   NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
   ```
5. `POST /api/checkout` with `{ "planId": "premium-monthly" }` creates a
   Checkout Session; the `CheckoutButton` component does this for you.
   Success → `/checkout/success`, cancel → `/checkout/cancel`.
6. **Gating paid content:** to actually lock premium content behind
   purchase, persist purchases. Recommended: add a
   [Stripe webhook](https://docs.stripe.com/webhooks) at
   `app/api/webhook/stripe/route.ts`, verify the signature
   (`Stripe-Version`/`Stripe-Signature`), listen for
   `checkout.session.completed`, and write a `purchases` row
   (user_id, plan, stripe_customer_id) to your database (Supabase works
   on the free tier). Then check that row server-side before rendering
   `/premium` content. Verify test cards with Stripe's
   [test card numbers](https://docs.stripe.com/testing#cards).

### Prices are USD placeholders

Edit `lib/plans.ts` to change names, prices shown, features and which
Stripe Price IDs are used. **Displayed prices must match the Stripe
Price amounts.**

## 5. Set up member accounts with Supabase

Courses and downloads are public. Member accounts use email and password.
The dashboard requires a verified session, and the admin page additionally
requires the trusted `app_metadata.role` value `admin`.

1. Create a [Supabase](https://supabase.com/dashboard) project and enable the
   Email provider and email confirmation.
2. Copy the Project URL and public publishable key from the project's Connect
   dialog. Add these settings to an ignored `.env.local` for development and
   to the Production environment in Vercel for the live build.

   ~~~dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
   NEXT_PUBLIC_SITE_URL=https://YOUR_LIVE_DOMAIN
   ~~~

   Existing deployments can still use `NEXT_PUBLIC_SUPABASE_ANON_KEY` as a
   fallback. Keep service-role and secret keys on the server.
3. In **Authentication → URL Configuration**, set **Site URL** to the live
   origin. For a separate local Supabase project, use `http://localhost:3000`
   as its Site URL. These email templates send links to that configured site.
4. In **Authentication → Email Templates**, set the confirmation and password
   reset links as shown below, keeping the surrounding copy appropriate for
   your site. Configure custom SMTP before enabling public enrollment.

   **Confirm signup**

   ~~~html
   <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email">
     Confirm your email
   </a>
   ~~~

   **Reset password**

   ~~~html
   <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery">
     Reset your password
   </a>
   ~~~

5. Redeploy on Vercel with Node.js 22 or newer. Test signup, email confirmation,
   sign-in, password recovery and sign-out in a private browser window. Verify
   that signed-out visitors can open courses and that the dashboard redirects
   them to login.

Supabase SSR stores the session in HTTP-only cookies. The dashboard verifies
the user with Supabase on the server. Learner progress still belongs to the
current browser. Existing browser-storage auth sessions require one fresh sign-in.
Grant admin access only through Supabase's trusted server-side Admin API.

## 6. Editing content

- **Pages:** `app/*/page.tsx`
- **Lessons (MDX):** `content/**/*.mdx` with frontmatter
  (`title`, `description`, `category`, `level`, `access: free|premium`)
- **Pricing:** `lib/plans.ts`
- **Free downloads:** drop files in `public/downloads/`
- **Branding:** edit `app/layout.tsx`, `components/SiteHeader.tsx`,
  `components/SiteFooter.tsx`

## 7. Deploy to Vercel (free Hobby tier)

### Option A — Git (recommended)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. On [vercel.com](https://vercel.com), **Add New → Project**, import
   the repo. Framework preset: **Next.js**. No extra build config.
3. Add the env vars from section 4/5 under **Environment Variables**
   (and `NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app`).
4. Deploy. Every push to `main` redeploys; preview URLs per branch/PR.

### Option B — Vercel CLI

```bash
npm i -g vercel        # or: npx vercel@latest
vercel login           # opens browser; one-time
vercel                 # link project + deploy preview
vercel --prod          # production deploy
# set envs:
vercel env add STRIPE_SECRET_KEY production
vercel env pull .env.local   # sync remote envs locally
```

**Free-tier notes:** Hobby is for personal/non-commercial use. Selling
products on your site is fine, but Vercel's *commercial* usage terms —
review [Vercel Hobby terms](https://vercel.com/docs/plans/hobby). Once
you take revenue at scale you may want the **Pro** plan. Stripe and
Supabase have their own free tiers; nothing here requires a paid
database.

### Set your real domain

Add a custom domain under **Project → Settings → Domains**, then set
`NEXT_PUBLIC_SITE_URL` to it. Update `metadataBase` accordingly
(`app/layout.tsx` reads `NEXT_PUBLIC_SITE_URL`).

## 8. Legal checklist before launching a paid site

- Review/replace template `/privacy`, `/terms`, refund policy, contact
  email (currently `*.example`).
- Show clear pricing, what customers get, and cancellation terms.
- Comply with your local consumer-protection / tax rules; consider
  collecting tax via Stripe Tax.

## 9. Notes

- Next.js 16 (`node_modules/next/dist/docs`); App Router; React 19;
  `@next/mdx` for `.mdx`. The `/admin` area is a scaffold — wire it to
  your database + admin-only auth before exposing it.
