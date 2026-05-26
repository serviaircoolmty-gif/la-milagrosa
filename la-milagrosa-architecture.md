# La Milagrosa Polo Club — Website Architecture & PRD
## Document for Cursor / Claude Code Development

---

## 1. Project Overview

**Product:** La Milagrosa Polo Club — Global website with booking system, horse catalog, and membership
**Brand:** La Milagrosa — premium polo lifestyle brand (Soho House + U.S. Polo Assn. model)
**Target:** International luxury travelers, polo enthusiasts, horse buyers, corporate clients
**Languages:** Spanish (primary), English, French, Portuguese (Phase 1). More later.
**Palette:** Tierra Argentina — Cuero (#5C3A1E), Silla (#8B5E3C), Trigo (#D4A05A), Arena (#F5E6C8), Tabaco (#2A1F14)
**Typography:** Playfair Display (headings), Montserrat (body/UI), Cormorant Garamond (quotes/editorial)

---

## 2. Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | **Next.js 14+ (App Router)** | SEO, i18n, server components, fast |
| Styling | **Tailwind CSS** | Rapid development, design tokens |
| Database | **Supabase (PostgreSQL)** | Auth, DB, storage, realtime, free tier |
| Payments | **Stripe** | International payments, subscriptions |
| Email | **Resend + React Email** | Transactional & marketing emails |
| CMS/Blog | **MDX files** or **Supabase** | SEO blog posts, multilingual |
| Hosting | **Vercel** | Auto-deploy, global CDN, analytics |
| Analytics | **PostHog** or **Vercel Analytics** | Funnels, events, free tier |
| i18n | **next-intl** | URL-based locale routing |
| Image CDN | **Vercel Image Optimization** | Auto WebP, resize, cache |
| Forms | **React Hook Form + Zod** | Validation, type safety |
| State | **Zustand** (if needed) | Lightweight global state |

---

## 3. Sitemap — Page Structure

```
/                           → Homepage (landing page enhanced)
/[locale]/                  → Localized homepage (es, en, fr, pt)
/[locale]/experiencias      → All experiences overview
/[locale]/experiencias/polo-holidays    → Polo Holidays detail
/[locale]/experiencias/polo-academy     → Polo Academy detail
/[locale]/experiencias/vida-de-campo    → Vida de Campo detail
/[locale]/experiencias/chukkers         → Chukkers & Torneos detail
/[locale]/experiencias/corporativos     → Corporate events detail
/[locale]/caballos          → Horse catalog (listings)
/[locale]/caballos/[slug]   → Individual horse detail page
/[locale]/nosotros          → About La Milagrosa
/[locale]/reservar          → Booking flow (date, experience, payment)
/[locale]/membresia         → La Milagrosa Club membership info
/[locale]/blog              → Blog listing (SEO)
/[locale]/blog/[slug]       → Blog post
/[locale]/contacto          → Contact form + WhatsApp + Instagram
/[locale]/privacidad        → Privacy policy
/[locale]/terminos          → Terms & conditions

/admin                      → Admin dashboard (protected)
/admin/reservas             → Manage bookings
/admin/caballos             → Manage horse catalog
/admin/blog                 → Manage blog posts
/admin/clientes             → CRM / client list
/admin/analytics            → Basic analytics
```

---

## 4. Database Schema (Supabase/PostgreSQL)

### Table: experiences
```sql
CREATE TABLE experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title JSONB NOT NULL,          -- {"es": "Polo Holidays", "en": "Polo Holidays"}
  description JSONB NOT NULL,    -- {"es": "...", "en": "..."}
  short_description JSONB,
  price_from DECIMAL(10,2),
  price_to DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  duration_days INTEGER,
  level TEXT,                    -- 'beginner', 'intermediate', 'advanced', 'all'
  images TEXT[],                 -- Array of image URLs
  featured BOOLEAN DEFAULT false,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### Table: bookings
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id UUID REFERENCES experiences(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  customer_country TEXT,
  customer_language TEXT DEFAULT 'es',
  guests INTEGER DEFAULT 1,
  start_date DATE NOT NULL,
  end_date DATE,
  notes TEXT,
  status TEXT DEFAULT 'pending',  -- 'pending', 'confirmed', 'paid', 'cancelled'
  total_amount DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  stripe_payment_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### Table: horses
```sql
CREATE TABLE horses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  breed TEXT DEFAULT 'Polo Argentino',
  age INTEGER,
  gender TEXT,                   -- 'mare', 'gelding', 'stallion'
  height_hands DECIMAL(3,1),
  stick_size TEXT,               -- '51', '52', '53'
  level TEXT,                    -- 'low_goal', 'medium_goal', 'high_goal'
  price DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  description JSONB,             -- {"es": "...", "en": "..."}
  pedigree TEXT,
  images TEXT[],
  video_url TEXT,
  status TEXT DEFAULT 'available', -- 'available', 'reserved', 'sold'
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### Table: blog_posts
```sql
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title JSONB NOT NULL,
  content JSONB NOT NULL,
  excerpt JSONB,
  cover_image TEXT,
  author TEXT DEFAULT 'La Milagrosa',
  tags TEXT[],
  locale TEXT DEFAULT 'es',
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### Table: contacts
```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  subject TEXT,
  message TEXT,
  source TEXT,                   -- 'website', 'instagram', 'whatsapp', 'referral'
  status TEXT DEFAULT 'new',     -- 'new', 'contacted', 'converted', 'archived'
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### Table: members
```sql
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  country TEXT,
  language TEXT DEFAULT 'es',
  membership_tier TEXT DEFAULT 'standard', -- 'standard', 'premium', 'founding'
  polo_level TEXT,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  active BOOLEAN DEFAULT true,
  joined_at TIMESTAMPTZ DEFAULT now()
);
```

---

## 5. Page Specifications

### 5.1 Homepage (/)

**Purpose:** Hero landing + overview of all services. Convert visitors to bookings or inquiries.

**Sections (in order):**
1. **Hero** — Full-screen background image (hero-rider.jpg). Logo centered. Title "La Milagrosa". Tagline. Two CTAs: "Reservá tu experiencia" + "Descubrí más"
2. **Marquee** — Scrolling text: Polo Holidays · Caballos Argentinos · Academia · Tradición
3. **About** — Two overlapping images + text about La Milagrosa. Stats: 365 days, 12+ languages, all levels
4. **Experiences** — 3 cards (Polo Academy, Vida de Campo, Chukkers). Each links to detail page
5. **Horses** — Split layout: text about horse sales + portrait image. CTA to catalog
6. **Languages** — Pill grid showing 12+ languages
7. **Testimonials** — 3 rotating quotes from international visitors
8. **CTA** — Full-width background image. "Tu aventura comienza aquí". Instagram + WhatsApp buttons
9. **Footer** — Logo, nav links, social, contact info

**Data:** Static content (no database queries needed for MVP)

### 5.2 Experiences Overview (/experiencias)

**Purpose:** Show all available experiences with filtering

**Sections:**
1. Hero banner with title "Experiencias"
2. Filter pills: All | Beginners | Advanced | Families | Corporate
3. Grid of experience cards (from `experiences` table)
4. Each card: image, title, short description, price range, duration, level badge, CTA button

**Data:** `SELECT * FROM experiences WHERE active = true ORDER BY featured DESC`

### 5.3 Experience Detail (/experiencias/[slug])

**Purpose:** Full detail of one experience. Drive booking.

**Sections:**
1. Hero image gallery (swipeable)
2. Title, description, duration, level, price
3. "What's included" list
4. "Typical day" schedule
5. Testimonial relevant to this experience
6. Booking CTA sticky bar at bottom
7. Related experiences

**Data:** `SELECT * FROM experiences WHERE slug = $1`

### 5.4 Horse Catalog (/caballos)

**Purpose:** Browse horses for sale. Filter by level, age, price.

**Sections:**
1. Hero: "Sangre de campeones"
2. Filters: Level (low/medium/high goal), Gender, Price range, Age
3. Grid of horse cards: photo, name, breed, age, gender, price, level badge
4. Each card links to detail page

**Data:** `SELECT * FROM horses WHERE status = 'available' ORDER BY featured DESC`

### 5.5 Horse Detail (/caballos/[slug])

**Purpose:** Full profile of one horse. Drive inquiry/purchase.

**Sections:**
1. Image gallery (5+ photos)
2. Video embed (if available)
3. Name, breed, age, gender, height, stick size, level
4. Description (bilingual)
5. Pedigree info
6. Price + "Consultar" CTA (opens contact form pre-filled with horse name)
7. Shipping info: "We export worldwide. Logistics included."
8. Related horses

**Data:** `SELECT * FROM horses WHERE slug = $1`

### 5.6 Booking Flow (/reservar)

**Purpose:** Multi-step booking and payment

**Steps:**
1. **Choose experience** — Select from available experiences
2. **Choose dates** — Calendar date picker. Show availability.
3. **Guest details** — Name, email, phone, country, number of guests, notes
4. **Review** — Summary of booking
5. **Payment** — Stripe Checkout (redirect or embedded)
6. **Confirmation** — Thank you page + email confirmation

**Data:** Creates row in `bookings` table. Triggers confirmation email via Resend.

### 5.7 Blog (/blog)

**Purpose:** SEO content in multiple languages. Attract organic traffic.

**Initial posts (create 5-10 for launch):**
- "What is a polo holiday? The complete guide" (EN)
- "Qué es un polo holiday: guía completa" (ES)
- "Best polo experiences in Argentina" (EN)
- "How to choose your first polo horse" (EN)
- "Polo for beginners: everything you need to know" (EN)
- "Les meilleures expériences de polo en Argentine" (FR)

**Data:** `SELECT * FROM blog_posts WHERE published = true ORDER BY published_at DESC`

### 5.8 Admin Dashboard (/admin)

**Purpose:** Manage the entire business. Protected by Supabase Auth.

**Sections:**
- **Dashboard home:** Today's bookings, new inquiries, total revenue, recent activity
- **Bookings:** Table view. Filter by status. Change status. Send emails.
- **Horses:** CRUD. Upload images. Toggle availability.
- **Blog:** CRUD. Write/edit posts. Toggle published.
- **Contacts:** Table of inquiries. Mark as contacted/converted.
- **Settings:** Experience management, pricing, languages

---

## 6. Component Library

### Design Tokens (tailwind.config.js)
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        cuero: '#5C3A1E',
        'cuero-light': '#7A5233',
        silla: '#8B5E3C',
        trigo: '#D4A05A',
        'trigo-light': '#E2BC82',
        arena: '#F5E6C8',
        'arena-light': '#FAF3E6',
        tabaco: '#2A1F14',
        'tabaco-mid': '#3D2E1F',
        cream: '#FDFAF4',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Montserrat', 'sans-serif'],
        editorial: ['Cormorant Garamond', 'serif'],
      },
    },
  },
};
```

### Core Components to Build
```
components/
├── ui/
│   ├── Button.tsx          — Primary (trigo bg), Outline (border), Ghost
│   ├── Card.tsx            — Experience card, Horse card, Blog card
│   ├── Badge.tsx           — Level badge, Status badge, Language pill
│   ├── Input.tsx           — Text, Email, Phone, Textarea
│   ├── Select.tsx          — Dropdown
│   ├── DatePicker.tsx      — Calendar for bookings
│   ├── ImageGallery.tsx    — Swipeable gallery for horses/experiences
│   ├── Modal.tsx           — Confirmation dialogs
│   └── Skeleton.tsx        — Loading states
├── layout/
│   ├── Navbar.tsx          — Logo + nav links + language switcher + CTA
│   ├── Footer.tsx          — Logo + links + social + contact
│   ├── Hero.tsx            — Full-screen hero with overlay
│   ├── Section.tsx         — Standard section wrapper with tag + title
│   └── Container.tsx       — Max-width container
├── features/
│   ├── ExperienceCard.tsx  — Card for experience listings
│   ├── HorseCard.tsx       — Card for horse catalog
│   ├── BookingForm.tsx     — Multi-step booking wizard
│   ├── ContactForm.tsx     — General inquiry form
│   ├── TestimonialSlider.tsx — Rotating testimonials
│   ├── LanguageGrid.tsx    — Language pill grid
│   ├── Marquee.tsx         — Scrolling text banner
│   └── BlogCard.tsx        — Blog post preview card
└── admin/
    ├── AdminLayout.tsx     — Sidebar + header
    ├── DataTable.tsx       — Sortable, filterable table
    ├── StatsCard.tsx       — Metric card for dashboard
    └── FormEditor.tsx      — Rich form for CRUD operations
```

---

## 7. Folder Structure

```
la-milagrosa/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx                    → Homepage
│   │   ├── experiencias/
│   │   │   ├── page.tsx                → Experience listing
│   │   │   └── [slug]/page.tsx         → Experience detail
│   │   ├── caballos/
│   │   │   ├── page.tsx                → Horse catalog
│   │   │   └── [slug]/page.tsx         → Horse detail
│   │   ├── reservar/page.tsx           → Booking flow
│   │   ├── nosotros/page.tsx           → About
│   │   ├── membresia/page.tsx          → Membership
│   │   ├── blog/
│   │   │   ├── page.tsx                → Blog listing
│   │   │   └── [slug]/page.tsx         → Blog post
│   │   ├── contacto/page.tsx           → Contact
│   │   ├── privacidad/page.tsx         → Privacy
│   │   └── terminos/page.tsx           → Terms
│   ├── admin/
│   │   ├── layout.tsx                  → Admin layout
│   │   ├── page.tsx                    → Dashboard
│   │   ├── reservas/page.tsx
│   │   ├── caballos/page.tsx
│   │   ├── blog/page.tsx
│   │   └── clientes/page.tsx
│   ├── api/
│   │   ├── bookings/route.ts
│   │   ├── contact/route.ts
│   │   ├── stripe/webhook/route.ts
│   │   └── horses/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/                         → See Component Library above
├── lib/
│   ├── supabase/
│   │   ├── client.ts                   → Browser client
│   │   ├── server.ts                   → Server client
│   │   └── admin.ts                    → Service role client
│   ├── stripe.ts                       → Stripe config
│   ├── resend.ts                       → Email config
│   └── utils.ts                        → Helpers
├── messages/
│   ├── es.json                         → Spanish translations
│   ├── en.json                         → English translations
│   ├── fr.json                         → French translations
│   └── pt.json                         → Portuguese translations
├── public/
│   └── img/                            → Static images
├── supabase/
│   └── migrations/                     → SQL migrations
├── tailwind.config.js
├── next.config.js
├── package.json
└── .env.local                          → API keys (never commit)
```

---

## 8. Environment Variables (.env.local)

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
STRIPE_SECRET_KEY=sk_live_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Resend (email)
RESEND_API_KEY=re_xxx

# App
NEXT_PUBLIC_APP_URL=https://lamilagrosa.com
NEXT_PUBLIC_DEFAULT_LOCALE=es
```

---

## 9. Development Phases for Cursor

### Phase A — Foundation (Day 1-2)
```
1. npx create-next-app@latest la-milagrosa --typescript --tailwind --app
2. Install dependencies: supabase, stripe, next-intl, react-hook-form, zod, resend
3. Configure tailwind.config.js with brand colors and fonts
4. Set up folder structure
5. Create layout components: Navbar, Footer, Hero, Section, Container
6. Create globals.css with Tierra Argentina palette
7. Create homepage matching the current landing page design
```

### Phase B — Content Pages (Day 3-4)
```
1. Create /nosotros page
2. Create /experiencias listing page with cards
3. Create /experiencias/[slug] detail page
4. Create /caballos catalog page with filters
5. Create /caballos/[slug] detail page
6. Create /contacto page with form
7. Create /blog listing and /blog/[slug] pages
8. Set up next-intl with es/en/fr/pt translations
```

### Phase C — Database & Backend (Day 5-6)
```
1. Set up Supabase project
2. Run SQL migrations (create tables)
3. Create API routes: /api/bookings, /api/contact, /api/horses
4. Connect Supabase client to pages
5. Create seed data: 3 experiences, 5 horses, 3 blog posts
6. Create admin layout and dashboard page
7. Create admin CRUD pages for bookings, horses, blog
```

### Phase D — Booking & Payments (Day 7-8)
```
1. Create multi-step booking form
2. Integrate Stripe Checkout
3. Create /api/stripe/webhook for payment confirmation
4. Set up Resend for booking confirmation emails
5. Create email templates: booking confirmation, inquiry received
6. Test full booking flow end-to-end
```

### Phase E — Polish & Launch (Day 9-10)
```
1. SEO: meta tags, Open Graph, structured data, sitemap.xml
2. Performance: image optimization, lazy loading, code splitting
3. Mobile: test all pages on mobile, fix responsive issues
4. Accessibility: alt tags, aria labels, keyboard navigation
5. Analytics: PostHog or Vercel Analytics setup
6. Deploy to Vercel, connect domain
7. Test Stripe in live mode
8. Launch!
```

---

## 10. SEO Strategy

### Target Keywords (by page)
| Page | Primary Keyword | Secondary Keywords |
|------|----------------|-------------------|
| Homepage | la milagrosa polo club | polo argentina, polo club argentina |
| Polo Holidays | polo holidays argentina | polo vacation, polo experience argentina |
| Academy | polo lessons argentina | learn polo, polo school argentina |
| Horses | polo horses for sale | argentine polo horses, buy polo horse |
| Blog | polo for beginners | how to play polo, polo rules |

### Technical SEO
- Every page gets unique `<title>` and `<meta description>` in each language
- Structured data (JSON-LD): Organization, LocalBusiness, Product (horses), Event (experiences)
- Sitemap.xml auto-generated by Next.js
- robots.txt allowing all crawlers
- Canonical URLs for multilingual pages
- hreflang tags for language alternates

---

## 11. Cursor Prompt Template

When you open Cursor, paste this as context to start building:

```
I'm building the La Milagrosa Polo Club website. Here are the specs:

- Next.js 14+ with App Router, TypeScript, Tailwind CSS
- Supabase for database and auth
- Stripe for payments
- next-intl for i18n (es, en, fr, pt)

Brand palette (Tierra Argentina):
- cuero: #5C3A1E (primary)
- silla: #8B5E3C (secondary)
- trigo: #D4A05A (accent/CTA)
- arena: #F5E6C8 (backgrounds)
- tabaco: #2A1F14 (text)
- cream: #FDFAF4 (light bg)

Typography:
- Headings: Playfair Display
- Body/UI: Montserrat
- Quotes: Cormorant Garamond

Design style: Luxury equestrian heritage. Warm earth tones.
Think Hermès meets Argentine estancia. Elegant but warm.

Please help me build [specific page/component].
```

---

*Document version 1.0 — La Milagrosa Polo Club — April 2026*
