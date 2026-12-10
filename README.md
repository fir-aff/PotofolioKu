# PortofolioKu — Modern Bento Portfolio & Headless CMS

Personal portfolio website built with **Next.js 16 (App Router)**, **Sanity.io (Headless CMS + Embedded Sanity Studio)**, **Tailwind CSS v4**, and **Framer Motion**, deployed 100% serverless on Vercel.

🔗 **Live Demo:** [https://potofolio-ku.vercel.app](https://potofolio-ku.vercel.app)

---

## ✨ Key Features

- **Bento Modern Grid Layout** — Responsive Bento-style home dashboard with smooth `framer-motion` animations.
- **Full Bilingual (`ID` / `EN`)** — Instant Indonesian and English language switcher across UI copy and CMS content.
- **Dark / Light Mode** — System-aware theme toggle with persistent preference.
- **Embedded Sanity Studio (`/studio`)** — Manage profile settings, avatar, CV (PDF), projects (with Portable Text rich content), experiences, skills, and certifications directly from `/studio`.
- **On-Demand ISR Revalidation (`/api/revalidate`)** — Supports Sanity webhooks for instant cache updates on publish (with 60s fallback revalidation).
- **Dual-Notification Contact Form (`/api/contact`)** — Sends incoming contact messages in parallel to **Telegram Bot** and **Web3Forms (Email)**.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Animation:** Tailwind CSS v4, Framer Motion
- **CMS & Media:** Sanity.io (`sanity`, `next-sanity`, `@sanity/image-url`, `@portabletext/react`)
- **Notifications:** Telegram Bot API, Web3Forms API
- **Hosting:** Vercel

---

## 📁 Project Structure

```text
├── app/
│   ├── (site)/              # Portfolio pages (Home, Projects, About, Contact)
│   ├── studio/[[...tool]]/  # Embedded Sanity Studio (/studio)
│   └── api/
│       ├── contact/         # POST /api/contact (Telegram + Web3Forms)
│       └── revalidate/      # POST /api/revalidate (Sanity webhook)
├── components/              # Bento UI, ThemeProvider, LanguageProvider, Sections
├── lib/                     # Types, i18n dictionary, URL helpers
├── sanity/                  # Sanity env, client, image builder, GROQ queries & schemas
└── sanity.config.ts         # Sanity Studio configuration
```

---

## 🚀 Getting Started (Local Development)

1. **Install dependencies:**

   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
   SANITY_REVALIDATE_SECRET=your_random_secret

   TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   TELEGRAM_CHAT_ID=your_telegram_chat_id
   WEB3FORMS_ACCESS_KEY=your_web3forms_access_key

   NEXT_PUBLIC_CV_URL=/cv.pdf
   ```

3. **Configure Sanity CORS Origins:**

   In [Sanity Manage](https://www.sanity.io/manage) → **API → CORS origins**, add `http://localhost:3000` (and your Vercel domain) with **Allow credentials** checked so `/studio` can authenticate and publish content.

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   - Portfolio: [http://localhost:3000](http://localhost:3000)
   - Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

---

## 📦 Build & Lint

```bash
npm run lint
npm run build
```
