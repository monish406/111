# NexoraTech Solutions — IT Software Company Website

A production-ready **React (Next.js 14 App Router)** website for an IT
software / consulting company. Built with the **App Router**, Tailwind CSS,
and reusable component architecture.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure (App Router)

```
it-software-website/
├── app/                        # App Router (routes = folders)
│   ├── layout.js               # Root layout (Navbar + Footer wrapper)
│   ├── page.js                 # Home page (route: /)
│   ├── globals.css             # Tailwind + global styles
│   ├── loading.js              # Global loading UI
│   ├── not-found.js            # Custom 404 page
│   │
│   ├── about/
│   │   └── page.js             # /about
│   │
│   ├── services/
│   │   └── page.js             # /services
│   │
│   ├── portfolio/
│   │   └── page.js             # /portfolio
│   │
│   ├── careers/
│   │   └── page.js             # /careers
│   │
│   ├── blog/
│   │   ├── page.js             # /blog (list)
│   │   └── [slug]/
│   │       └── page.js         # /blog/:slug (dynamic route)
│   │
│   ├── contact/
│   │   └── page.js             # /contact
│   │
│   └── api/
│       └── contact/
│           └── route.js        # POST /api/contact (Route Handler)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── ui/
│   │   ├── Card.jsx
│   │   └── SectionWrapper.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── ServicesGrid.jsx
│       ├── Testimonials.jsx
│       ├── CTA.jsx
│       └── ContactForm.jsx     # "use client" form component
│
├── public/
│   └── images/
│
├── lib/                        # (helpers/utilities go here)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json               # "@/..." path alias
└── package.json
```

## 🧭 Routing (App Router) Notes

- Every folder inside `app/` becomes a **route segment**; a `page.js` inside
  it makes that segment publicly accessible (e.g. `app/about/page.js` → `/about`).
- `app/blog/[slug]/page.js` is a **dynamic route** — matches `/blog/anything`.
  `generateStaticParams()` pre-renders known slugs at build time.
- `app/layout.js` wraps **all** pages with the shared Navbar/Footer — no need
  to repeat them per page.
- `app/api/contact/route.js` is a **Route Handler** — the App Router's
  replacement for `pages/api`. It exports HTTP-method functions (`POST`, `GET`,
  etc.) directly.
- `loading.js` and `not-found.js` are special files automatically used by
  the router for loading and 404 states.

## 🎨 Pages Included

| Route            | Purpose                                   |
|-------------------|--------------------------------------------|
| `/`               | Home — Hero, Services, Testimonials, CTA  |
| `/about`          | Company mission, vision, timeline         |
| `/services`       | Detailed service breakdown                |
| `/portfolio`      | Case studies / project showcase           |
| `/blog`           | Article listing                           |
| `/blog/[slug]`    | Individual blog post (dynamic route)      |
| `/careers`        | Job openings                              |
| `/contact`        | Contact form (calls `/api/contact`)       |

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **lucide-react** (icons)

## 📦 Build for Production

```bash
npm run build
npm start
```

## ✏️ Customization

- Update company name/branding in `components/layout/Navbar.jsx` and `Footer.jsx`.
- Edit service offerings in `components/sections/ServicesGrid.jsx`.
- Replace placeholder text/images across `app/*/page.js` files with real content.
- Connect `/api/contact` to a real email service (Resend, SendGrid, Nodemailer) or CRM.
