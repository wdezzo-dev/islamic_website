# التقنية المستخدمة | Tech Stack

## ✅ Current (قيد الاستخدام حاليًا)

| Technology | Purpose |
|------------|---------|
| **Stitch (Google)** | UI design & prototyping — screens designed visually via MCP |
| **Stitch-generated HTML** | Static HTML screens exported from Stitch designs |

## 🚧 Future (مخطط للإضافة)

### 🖥️ Frontend

| Technology | Why |
|------------|-----|
| **Next.js** (App Router) | SEO for story pages + persistent layout keeps **Audio Player** playing across page navigation |
| **TypeScript** | Type safety for deeply nested relational data (Prophet → Father → Location → Miracles) |
| **Tailwind CSS** | Native RTL support via logical properties (`ps-4` instead of `pl-4`); flips UI automatically with `dir="rtl"` |
| **Framer Motion** | Smooth drag-to-pan, zoom, and popup animations for the **Prophets' Family Tree** |
| **Zustand** | Lightweight global state for the persistent **Audio Player** (play, pause, queue, current track) |

### 🗄️ Backend & CMS

| Technology | Why |
|------------|-----|
| **Sanity.io** | Headless CMS with rich document relationships (e.g., linking "Ismail" as son of "Ibrahim") + Portable Text for embedding maps/Quranic widgets inside story content |
| **Supabase** (PostgreSQL) | Optional — user auth, quiz scores, bookmarks ("اقرأ لاحقًا") |

### 🗺️ Maps & Search

| Technology | Why |
|------------|-----|
| **Mapbox GL JS** (`react-map-gl`) | Custom historical/parchment map style showing ancient Prophet locations without modern borders |
| **Algolia** | Typo-tolerant search optimized for Arabic (handles roots, prefixes, and partial matches) |

### 🎧 Media & Storage

| Technology | Why |
|------------|-----|
| **Cloudflare R2** / **AWS S3** | Cheap, fast streaming for high-quality audio files (Quranic recitation, stories) |
| **next/image** | Automatic compression & resizing for Islamic art backgrounds and thumbnails |

### 🚀 Hosting

| Technology | Why |
|------------|-----|
| **Vercel** | Edge-delivery optimized for Next.js; fast global load times |

### 🛠️ Dev Tooling

| Technology | Purpose |
|------------|---------|
| **ESLint** | Code quality & consistency |
| **Prettier** | Automatic formatting |
| **Husky** | Pre-commit hooks |
