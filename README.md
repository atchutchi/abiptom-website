# ABIPTOM | Digital Agency Website & Core

> Public website and restricted internal management area for ABIPTOM SARL, a technology and creative agency based in Bissau, Guinea-Bissau. Built with Next.js 16.4.6, TypeScript and a dark design with gold accents.

[![Live Site](https://img.shields.io/badge/Live-abiptom.gw-F5B800?style=flat&logo=vercel&logoColor=black)](https://abiptom.gw)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000?logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

![ABIPTOM homepage with the interactive team gallery](./docs/images/homepage.jpg)

[Visit the website](https://www.abiptom.gw) · [Explore the blog](https://www.abiptom.gw/blog) · [Restricted access](https://www.abiptom.gw/login)

---

## Overview

ABIPTOM SARL ("Guardião das Novas Tecnologias") is a full-service digital agency operating in Guinea-Bissau. This website serves as the company's digital presence, showcasing services, portfolio, team, and providing lead generation capabilities through intelligent forms and an AI-powered chatbot.

The site features an immersive, dark cinematic design inspired by award-winning agencies, with smooth scrolling, custom cursor interactions, text splitting animations, and a gold (#F5B800) accent colour palette that reflects the ABIPTOM brand identity.

**Key highlights:**

- Public website and ABIPTOM Core on the same domain, with separate public and restricted layouts
- Interactive gallery of 18 team members, with Atchutchi initially centred
- Accessible homepage news carousel with automatic playback and manual controls
- Editorial blog with featured news, search, category and topic filters
- Published local articles remain available when Contentful is not configured or unavailable
- Animated branded chat mascot and Gemini assistant with bounded requests and fallback contact options
- Existing Supabase authentication, records and role-based access retained
- SEO metadata, sitemap, RSS feed, security headers and rate limiting

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| [Next.js 16.4.6](https://nextjs.org) | React framework (App Router, SSG/SSR) |
| [TypeScript 5](https://typescriptlang.org) | Type safety |
| [Tailwind CSS 3.4](https://tailwindcss.com) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com) | Accessible interface and carousel primitives |
| [Embla Carousel 8.5](https://www.embla-carousel.com) | Homepage news carousel and touch navigation |
| [Radix UI](https://radix-ui.com) | Headless UI components (20+ primitives) |
| [Framer Motion 12](https://framer.com/motion) | Declarative animations |
| [GSAP 3.14](https://gsap.com) | ScrollTrigger and timeline animations |
| [Lenis 1.3](https://lenis.darkroom.engineering) | Smooth scrolling |
| [Lucide React](https://lucide.dev) | Icon library |

### Backend & Services

| Technology | Purpose |
|---|---|
| [Supabase](https://supabase.com) | Auth, PostgreSQL, Storage (media uploads) |
| [Contentful](https://contentful.com) | Optional CMS source merged with published local articles |
| [Google Gemini](https://ai.google.dev) | AI assistant with configured model fallback |
| [EmailJS](https://emailjs.com) | Transactional email (contact + careers forms) |
| [Nodemailer](https://nodemailer.com) | Server-side email fallback |
| [Zod](https://zod.dev) | Schema validation |
| [React Hook Form](https://react-hook-form.com) | Form management |
| [JSON Web Tokens](https://jwt.io) | CSRF protection |

### Infrastructure

| Technology | Purpose |
|---|---|
| [Vercel](https://vercel.com) | Hosting, Edge Functions, Preview Deployments |
| [Google Analytics](https://analytics.google.com) | Traffic analytics |
| [Playwright](https://playwright.dev) | End-to-end testing |

### Typography & Design

| Font | Usage |
|---|---|
| Barlow Condensed | Display and section headings |
| Barlow | Body text and interface |

Fonts are served locally from `assets/fonts` using `next/font/local`.

---

## Features

### Navigation & Layout

- **Fixed header** with logo and animated hamburger menu (three-line → X transform)
- **Fullscreen overlay navigation** with staggered link animations and contact info
- **Smooth scrolling** via Lenis with custom easing
- **Custom animated cursor** (circular, responsive to element type, disabled on mobile)
- **Page transitions** between routes via Framer Motion `AnimatePresence`
- **Preloader animation** with ABIPTOM branding (runs once per session)
- **Grain/noise texture overlay** for cinematic depth

### Homepage

- **Team-led hero** with a clear service message, quotation CTA and project shortcut
- **Interactive team gallery** with 18 dark-background portraits, Atchutchi initially at the centre, Emerson and Clayton beside him, pointer movement, drag, arrow controls and a return-to-centre button
- **Project preview** linking to three case studies and the full portfolio
- **Services overview** with six entry points and a link to the complete services page
- **About preview** using the photograph of three ABIPTOM colleagues working together
- **Client logos carousel** with 42 logos, consistent spacing, no white cards and grayscale-to-colour hover or focus states
- **News carousel** in “Por dentro dos projectos.” with seven published articles, eight-second automatic playback, previous/next controls, indicators and a play/pause button
- **Accessible playback** pauses on hover, keyboard focus, drag, hidden tabs and when the carousel is outside the viewport. Reduced-motion users navigate manually without slide animation
- **Contact CTA** with quotation and WhatsApp links

The homepage news source is `lib/data/published-blog-posts.ts`. The partnership article is deliberately placed first without being duplicated.

### Services (`/servicos`)

- Main services listing page with 9 service cards
- Social media packages (Básico, Silver, Gold, Premium+) with pricing cards
- **9 dedicated service pages**, each redesigned with the Obys dark system:
  - Marketing Digital, Design Gráfico, Desenvolvimento Web
  - Social Media, Fotografia, Produção de Vídeo
  - Desenvolvimento de Software, Animação 2D, Redes/Cablagem/Helpdesk

### Portfolio (`/portfolio`)

- Interactive category filters (Todos, Websites, Design, Social Media, Vídeo, Documentos)
- Animated filtering with `AnimatePresence`
- 25+ portfolio items with hover overlays
- Video entries with circular play button → embedded YouTube iframe
- Client logos section

### Blog (`/blog`)

![ABIPTOM editorial blog with the featured partnership article](./docs/images/blog.jpg)

- **Editorial opening** with “Por dentro da ABIPTOM.” and one featured article
- **Featured partnership news** covering one year of collaboration with 1XBET, dated 1 September 2026
- **Responsive article grid** with one, two or three columns and clear dates, categories and reading times
- **Combined search and filters** using `q`, `categoria` and `tag` in the URL, plus normalised pagination through `page`
- **Clear and empty states** for searches with no matches, with accessible labels and visible keyboard focus
- **Resilient content loading** renders published local articles first, then merges additional Contentful posts by slug through `/api/blog/posts`
- **Article pages**, sitemap and RSS continue to expose the published stories

Local articles are defined in `lib/data/published-blog-posts.ts`, with the partnership content in `lib/data/partnership-news.ts`. Contract files, fees and private contractual details are not published.

### Contact (`/contacto`)

- Two-column layout: contact info + dark form
- Mathematical CAPTCHA for spam prevention
- EmailJS integration for form submission
- CSRF token protection
- Embedded Google Maps
- WhatsApp CTA with direct link

### Careers (`/trabalhe-conosco`)

- Application form with file upload support
- Reasons to work at ABIPTOM (styled cards)
- Mathematical CAPTCHA + CSRF protection
- EmailJS integration

### About (`/quem-somos`)

- Company overview with asymmetric image layout
- Company metrics and a Mission, Vision and Values section
- Team grid with 18 members and consistent dark-background portraits
- Updated profiles include Ianna Silva, Nancy Da Costa, Indira dos Santos, Chisiliana da Costa, Adjania Iaia Gomes and José Bondi
- Shared team photograph matches the homepage About section

### AI Chatbot

- Google Gemini API with the model fallback list defined in `lib/chat/chatbot-config.ts`
- Black and gold ABIPTOM mascot with the logo on its chest, floating and blinking animations, and reduced-motion support
- Client requests support cancellation and a 24-second timeout, with an 18-second server deadline for model attempts
- Full ABIPTOM context injected via system prompt (services, contacts, clients, pricing rules)
- Quick action buttons for common queries
- Inline lead capture form when quotation intent is detected
- Conversation persistence in `localStorage`
- Rate limiting (30 messages/minute)
- Fallback to WhatsApp when API fails

### Admin

- **Restricted access** through `/login`, linked from the public header
- **Integrated ABIPTOM Core** under `/admin` and `/staff`, retaining the `ca`, `dg`, `coord` and `staff` roles
- **Management modules** for users, clients, invoices, projects, payroll, HR/contracts, expenses, stock, tasks, messages, dividends, reports and settings
- **Dark frosted interface** with shared components, charts and a wider Users table
- **Account activation controls** in user management, subject to the existing permissions
- **Permanent invoice deletion** restricted to active `ca` users, with explicit confirmation. Invoices with recorded payments or a paid state cannot be deleted. The invoice and its line items are retained in the audit log in the same transaction as deletion, and invoice numbers are never reset or reused
- **Paid invoice correction** for active `ca` users only. When the entire invoice was issued in error and no money was received, the operator confirms the mistake and gives a reason. The invoice and all payments remain available as history. The reversal and audit entry commit together. Reversed amounts are excluded from billing, receipts, cash flow and new payroll imports. Existing payroll snapshots are not recalculated. Apply `core/lib/db/migrations/20261214_invoice_reversal.sql` before deploying this version. Historical cancellations are not automatically treated as reversals.
- **Separate layouts and styles** for the public website and Core, with independent Tailwind compilation
- **Separate service configuration** for public-site and Core Supabase connections. Existing databases and records are reused
- **Review mode** disables real login, writes, scheduled jobs and Core database access in local reviews and Vercel Preview deployments

Keep production credentials on the existing production project. Never run seeds, migrations or restore operations as part of a visual or documentation release.

---

## User Stories

<details>
<summary><strong>Click to expand user stories</strong></summary>

### Visitor

- As a **visitor**, I can **browse the homepage** so that I **understand what ABIPTOM offers at a glance**
- As a **visitor**, I can **navigate to any service page** so that I **learn about specific services in detail**
- As a **visitor**, I can **view the portfolio** so that I **see examples of ABIPTOM's previous work**
- As a **visitor**, I can **filter portfolio by category** so that I **find relevant projects quickly**
- As a **visitor**, I can **read blog articles** so that I **stay informed about ABIPTOM's work and insights**
- As a **visitor**, I can **learn about the team** so that I **know who will be working on my project**
- As a **visitor**, I can **browse, pause or swipe the homepage news** so that I **discover articles at my own pace**
- As a **visitor**, I can **combine search, category and topic filters** so that I **find relevant articles and share the filtered URL**

### Potential Client

- As a **potential client**, I can **submit a contact form** so that I **request a quote for services**
- As a **potential client**, I can **interact with the AI chatbot** so that I **get quick answers about services and pricing**
- As a **potential client**, I can **click the WhatsApp CTA** so that I **contact ABIPTOM directly via messaging**
- As a **potential client**, I can **fill the lead form in the chatbot** so that I **receive a personalised quotation**

### Job Applicant

- As a **job applicant**, I can **submit a careers form** so that I **apply for a position at ABIPTOM**
- As a **job applicant**, I can **upload my CV** so that I **attach relevant documents to my application**

### Admin

- As an **admin**, I can **sign in through the public website** so that I **access the internal modules allowed by my existing role**
- As an **admin**, I can **maintain local published articles or use the Contentful integration** so that I **keep the blog updated**
- As an **admin**, I can **upload media via Supabase** so that I **manage portfolio images and assets**

</details>

---

## Architecture

### Project Structure

```text
abiptom-website/
├── app/
│   ├── (public)/                # Public layout, homepage and agency pages
│   │   ├── page.tsx             # Homepage and published news source
│   │   ├── blog/                # Editorial listing and [slug] article pages
│   │   ├── quem-somos/          # About and team profiles
│   │   ├── servicos/            # Services and dedicated service pages
│   │   ├── portfolio/           # Portfolio with filters
│   │   ├── contacto/            # Contact form
│   │   └── trabalhe-conosco/    # Careers
│   ├── (core)/                  # Separate restricted layout
│   │   ├── (auth)/              # Login and password recovery pages
│   │   ├── admin/               # Internal management modules
│   │   ├── staff/               # Staff workspace
│   │   └── auth/                # Authentication callbacks
│   ├── api/                     # Public and protected API routes
│   ├── globals.css              # Public styles
│   ├── design-tokens.css        # Brand tokens
│   ├── sitemap.ts               # Sitemap
│   └── rss.xml/                 # RSS feed
├── components/
│   ├── blog/                    # BlogIndex, search and article rendering
│   ├── chat-bot/                # Assistant and animated mascot
│   ├── ui/                      # shadcn/ui and Embla carousel primitives
│   ├── home-news-carousel.tsx   # Accessible automatic news carousel
│   ├── team-gallery.tsx         # Pointer, touch and keyboard team gallery
│   ├── hero-section.tsx         # Team-led homepage hero
│   ├── client-logos.tsx         # Normalised grayscale/colour logo strip
│   ├── site-header.tsx          # Public navigation and login entry
│   └── site-footer.tsx          # Public footer
├── core/                        # Core components, styles, auth and data logic
├── lib/
│   ├── data/                    # Published posts and partnership article
│   ├── blog-index.ts            # Search, filters and pagination rules
│   ├── team-gallery.ts          # Team order and movement helpers
│   ├── brand-fonts.ts           # Locally served Barlow fonts
│   ├── chat/                    # Assistant configuration and request handling
│   ├── contentful/              # Optional CMS integration
│   └── supabase/                # Public-site Supabase helpers
├── utils/supabase/              # Public-site SSR authentication helpers
├── assets/fonts/                # Local font files and licences
├── public/
│   ├── core-assets/             # Compiled Core stylesheet
│   └── images/
│       ├── blog/                # Article photography
│       ├── chat/                # Branded mascot
│       ├── clients/             # 42 client logos
│       └── team/                # Group photo and dark portraits
├── checks/                      # Security, content and regression checks
├── scripts/                     # Review server and separate Core CSS build
├── docs/images/                 # Current public-site screenshots
├── proxy.ts                     # Route isolation, sessions and security headers
├── vercel.json                  # Existing scheduled job configuration
├── tailwind.config.ts           # Public theme
├── next.config.mjs              # Next.js configuration
└── playwright.config.ts         # E2E configuration
```

### API Endpoints

| Endpoint | Methods | Description |
|---|---|---|
| `/api/chat` | POST | AI chatbot with Gemini model fallback |
| `/api/chat/config` | GET | Chatbot configuration (public) |
| `/api/chat/history` | GET, POST | Conversation history (in-memory) |
| `/api/contact` | POST | Contact form handler with EmailJS |
| `/api/careers` | POST | Careers form handler with EmailJS |
| `/api/upload` | POST | Authenticated media upload to Supabase |
| `/api/blog/posts` | GET | Published local posts merged with Contentful, deduplicated by slug (60-second revalidation) |
| `/api/users` | GET | Protected Core user listing, requires an authorised session |
| `/api/contentful-webhook` | POST | Contentful webhook for ISR revalidation |
| `/api/revalidate` | POST, GET | On-demand ISR revalidation |
| `/rss.xml` | GET | RSS feed (XML) |
| `/sitemap.xml` | GET | Dynamic sitemap |

### Security

- **Content Security Policy (CSP)** with separate public/Core policies and request nonces for Core scripts
- **HSTS**: HTTP Strict Transport Security enabled
- **Frame protection** configured separately for public and restricted routes
- **CSRF protection**: JWT-based tokens on all forms
- **Rate limiting**: in-memory limiter per IP per endpoint
- **Input validation**: Zod schemas on all form submissions
- **CORS**: origin validation on API routes

---

## Design System

The site uses a custom design system inspired by [Obys Agency](https://obys.agency):

### Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg-primary` | `#080808` | Page background |
| `--bg-secondary` | `#151515` | Alternate sections |
| `--bg-surface` | `#0B0B0B` | Card surfaces |
| `--accent-gold` | `#F5B800` | Primary accent (ABIPTOM brand) |
| `--accent-gold-hover` | `#FFD040` | Hover state |
| `--text-primary` | `#FFFFFF` | Headings |
| `--text-secondary` | `#A4A4A4` | Body text |
| `--text-muted` | `#575757` | Labels, captions |
| `--border-dark` | `#3E3E3E` | Borders, dividers |

### Typography Scale

| Class | Size | Font |
|---|---|---|
| `heading-hero` | clamp(3rem, 8vw, 8.75rem) | Barlow Condensed |
| `heading-section` | clamp(2.5rem, 7vw, 8.75rem) | Barlow Condensed |
| `heading-subsection` | clamp(1.5rem, 3vw, 2.5rem) | Barlow Condensed |
| `body-large` | clamp(1.125rem, 2vw, 1.75rem) | Barlow |
| `body-base` | clamp(1rem, 1.2vw, 1.125rem) | Barlow |
| `text-label` | clamp(0.75rem, 1vw, 0.875rem) | Barlow (uppercase) |

### Animation

- **Default easing:** `cubic-bezier(.3, .86, .36, .95)`: 350ms
- **Page easing:** `cubic-bezier(.4, 0, 0, 1)`: 1500ms
- `prefers-reduced-motion` respected in all animation components

---

## SEO & Performance

- **Dynamic sitemap** generated from route structure (`app/sitemap.ts`)
- **robots.txt** allowing all crawlers, blocking `/admin/` and `/api/`
- **Open Graph metadata** with images for social sharing
- **Twitter Card** metadata (summary_large_image)
- **RSS feed** at `/rss.xml`
- **Local font optimisation** via `next/font/local` with `display: "swap"`
- **Image optimisation** via `next/image` with AVIF/WebP formats
- **Lazy loading** on non-critical images
- **Contentful webhook** for ISR revalidation (blog content updates without rebuilds)

---

## Testing

### E2E Testing (Playwright)

The project includes a Playwright configuration for end-to-end testing:

```bash
npm run test          # Run all tests
npm run test:ui       # Run with Playwright UI
npm run test:debug    # Run in debug mode
npm run test:report   # Show test report
```

Configured browsers: Chromium, Firefox, WebKit, plus mobile viewports (Pixel 5, iPhone 12).

### Release Checks

```bash
npm run test:security       # Security, published content and blog filter checks
npm run build               # Builds the public site and separate Core CSS
npm run preview             # Starts the built site in isolated review mode
npm run test:preview        # HTTP checks against the running review server
```

`npm run preview` listens on `127.0.0.1:3000` by default. Set `ABIPTOM_REVIEW_PORT` to use another local port. The review server removes external-service variables and blocks real writes and Core data access. It is a visual review environment, not a real authentication test.

### Manual Testing Checklist

| Feature | Expected |
|---|---|
| Homepage team gallery | Atchutchi initially centred, pointer/drag/arrow navigation works |
| Homepage news | Seven articles, eight-second playback, arrows, indicators and pause work |
| News accessibility | Hover/focus stops playback, reduced motion uses manual controls |
| Blog | Featured article appears once, remaining articles form a responsive grid |
| Blog filters | Search, category and topic combine in the URL, clear and empty states work |
| Partnership article | Date remains 1 September 2026, three supplied photos, no contract amounts |
| Public assistant | Responds or shows the contact fallback, mascot honours reduced motion |
| Restricted routes | Anonymous `/admin/users` redirects to login and `/api/users` returns 401 |
| Mobile layout | No horizontal overflow, news supports touch navigation |

The December 2026 blog/carousel release passed 77 security and content checks, 24 preview HTTP checks, TypeScript, targeted ESLint and a production build before approval. Browser checks covered desktop, mobile, automatic playback, pause, keyboard controls, indicators and drag. These checks do not replace a full authenticated Core regression run.

---

## Setup & Deployment

### Prerequisites

- Node.js 20.9+ (use the version configured for the Vercel project)
- npm or pnpm

### Local Development

```bash
# Clone
git clone https://github.com/atchutchi/abiptom-website.git
cd abiptom-website

# Install dependencies
npm ci

# For an isolated visual review without production credentials
npm run dev:review

```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). For real integration work, use a separate test environment and the variable names in `.env.integration.example`.

### Environment Variables

The following names belong to the public-site integration. Core uses separate names listed in `.env.integration.example`, including `NEXT_PUBLIC_CORE_SUPABASE_URL`, `NEXT_PUBLIC_CORE_SUPABASE_ANON_KEY`, `CORE_SUPABASE_SERVICE_ROLE_KEY`, `CORE_DATABASE_URL` and `CORE_DATABASE_DIRECT_URL`. Do not substitute one connection for the other or copy production credentials into a review environment.

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SUPABASE_BUCKET=media

# Contentful
CONTENTFUL_SPACE_ID=
CONTENTFUL_ACCESS_TOKEN=
CONTENTFUL_ENVIRONMENT=master
CONTENTFUL_WEBHOOK_SECRET=

# EmailJS
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_EMAILJS_TEMPLATE_CONTACT=
NEXT_PUBLIC_EMAILJS_TEMPLATE_CAREERS=
EMAILJS_PRIVATE_KEY=

# Google Gemini (Chatbot)
GEMINI_API_KEY=

# Auth & Security
JWT_SECRET=
REVALIDATE_SECRET=

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=

# Site
NEXT_PUBLIC_SITE_URL=https://www.abiptom.gw
```

### Deploy to Vercel

Production uses the existing `abiptom-website` project in the `atchutchis-projects` team. The production branch is `master`, serving [www.abiptom.gw](https://www.abiptom.gw).

1. Create a `codex/` branch and run the relevant checks.
2. Review the Vercel Preview deployment. Preview mode disables real Core access and writes.
3. Obtain approval for the tested visual changes.
4. Merge the approved commit into `master` through a pull request.
5. Wait for the matching production deployment to reach `READY` and verify the live pages and access guards.

Keep the existing environment variables, Supabase connections and scheduled jobs. Visual and documentation changes do not require migrations, seeds, a new database or a restore. If code needs to be rolled back, revert the deployment without overwriting newer records.

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Playwright tests |
| `npm run test:security` | Run security, content and blog logic checks |
| `npm run test:core` | Run Core unit tests |
| `npm run dev:review` | Develop an isolated visual review without production integrations |
| `npm run preview` | Serve the built site in isolated review mode |
| `npm run test:preview` | Verify HTTP isolation of the running review server |
| `npm run supabase:init` | Migration helper, never part of routine visual releases |
| `npm run contentful:webhook` | Setup Contentful webhook |

---

## Future Development

- [x] Published article pages with `[slug]` routing and optional Contentful integration
- [x] Editorial blog with search, category/topic filters and featured news
- [x] Accessible automatic homepage news carousel
- [x] Public website and restricted Core access on the same domain
- [ ] Multi-language support (Portuguese / French / English) via `next-intl`
- [ ] Client dashboard for project tracking
- [ ] Online payment integration for service packages
- [ ] Lighthouse CI integration in deployment pipeline
- [ ] Newsletter subscription with email automation
- [ ] Portfolio case study detail pages

---

<details>
<summary><strong>Troubleshooting</strong></summary>

### npm install fails with EACCES

**Problem:** Permission denied when running `npm install` due to cache directory ownership.

**Solution:**
```bash
rm -rf ~/.npm/_cacache
npm install --cache /tmp/npm-cache-temp
```

### Blog appears empty without Contentful

**Problem:** Treating the CMS as the only content source hides published articles when credentials are missing or the request fails.

**Solution:** Keep `publishedBlogPosts` as the initial source. `/api/blog/posts` merges CMS entries by slug and falls back to local posts. Check the listing, homepage carousel and individual article routes after a release.

### Login is disabled on a Preview deployment

**Problem:** A Vercel Preview or isolated local review displays a disabled login form.

**Solution:** This is intentional. Review mode does not connect to the real Core database or execute writes. Validate real authentication only in an authorised test or production environment, without disabling review isolation.

### Gemini API model availability

**Problem:** Primary AI model (Gemini 2.5 Flash) may be temporarily unavailable or reach rate limits on the free tier.

**Solution:** The chatbot tries the models in `lib/chat/chatbot-config.ts` within a bounded deadline. If they fail, it displays the contact fallback. Use the existing server-side `GEMINI_API_KEY` and never expose it in browser code.

</details>

---

## Credits

- **Design inspiration:** [Obys Agency](https://obys.agency)
- **UI components:** [shadcn/ui](https://ui.shadcn.com) by [@shadcn](https://twitter.com/shadcn)
- **Icons:** [Lucide](https://lucide.dev)
- **Fonts:** [Google Fonts](https://fonts.google.com) (Barlow, Barlow Condensed, served locally)
- **Smooth scroll:** [Lenis](https://lenis.darkroom.engineering) by Darkroom
- **CMS:** [Contentful](https://contentful.com)
- **Database & Auth:** [Supabase](https://supabase.com)
- **AI:** [Google Gemini](https://ai.google.dev)

---

## License

This project is proprietary software owned by ABIPTOM, SARL.

© 2026 ABIPTOM, SARL. All rights reserved.

---

<p align="center">
  <strong>ABIPTOM</strong>: Guardião das Novas Tecnologias<br>
  Bairro Ajuda IA Fase, Bissau, Guiné-Bissau<br>
  <a href="https://abiptom.gw">abiptom.gw</a> · <a href="mailto:info@abiptom.gw">info@abiptom.gw</a> · <a href="https://wa.me/245966865331">+245 966 865 331</a>
</p>
