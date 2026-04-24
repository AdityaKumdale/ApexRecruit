<p align="center">
  <img src="public/images/logo.png" alt="ApexRecruit Logo" width="80" />
</p>

<h1 align="center">ApexRecruit</h1>

<p align="center">
  <strong>AI-Powered Talent Sourcing Platform</strong>
</p>

<p align="center">
  A modern, full-featured job board and recruitment platform focusing on cadidate experience built with React 19, TypeScript, and Vite. Inspired by real-world talent sourcing platforms, ApexRecruit delivers a premium UI experience complete with animated interactions, responsive design, and a fully functional mock backend.
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#️-tech-stack">Tech Stack</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-demo-credentials">Demo Credentials</a>
</p>

---

## ✨ Features

### 🏠 Landing Page
- **Hero section** with gradient backgrounds and dual CTA buttons
- **Animated radar scanner** built with Framer Motion — a rotating conic-gradient sweep with staggered avatar pop-in animations
- **Stats dashboard** showcasing platform metrics (73K+ job seekers, 350+ companies, etc.)
- **Testimonials carousel**, team section, and trusted-by logos
- Auto-redirect to `/jobs` for authenticated users

### 🔍 Job Search & Discovery
- **Real-time debounced search** (300ms) across job titles, skills, companies, and locations
- **Infinite scroll** with Intersection Observer — loads 10 jobs at a time with a spinner sentinel
- **Dual-tab interface** for logged-in users: "Live Jobs" and "Applied Jobs" with independent counts
- **Scroll position persistence** via `sessionStorage` — navigating back restores your exact position

### 📋 Job Detail View
- Clean, structured layout with a 3-column details grid (Role, Employment, Activity)
- Live "Active" status indicator with a pulsing green dot animation
- **Apply flow** with React Router `Form` actions, optimistic UI, and success/error feedback badges
- Auth-gated applications — unauthenticated users are redirected to login with a `redirectTo` param

### 🔐 Authentication
- Login/Signup pages with form validation
- Session management via `localStorage` (token + user data)
- Protected routes using a `requireAuth` utility
- Dynamic header — shows user dropdown (profile, logout) when authenticated; full nav when not

### 📱 Responsive Design
- Fully responsive across mobile, tablet, and desktop breakpoints
- **Slide-in mobile navigation drawer** with backdrop overlay, focus management, and smooth CSS transitions
- Adaptive header width — narrower container on authenticated job board pages for a focused reading experience

### 🎨 UI/UX Polish
- **Framer Motion** animations: staggered reveals, spring physics, viewport-triggered effects
- Tailwind CSS v4 with a custom orange/slate color palette
- Micro-interactions on hover (scale transforms, shadow lifts, color transitions)
- Custom branded logo and consistent typography

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 7](https://vite.dev/) + [Bun](https://bun.sh/) runtime |
| **Routing** | [React Router v6](https://reactrouter.com/) (data router with loaders & actions) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` plugin |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [React Icons](https://react-icons.github.io/react-icons/) (HeroIcons, FontAwesome, Ionicons, etc.) |
| **Mock Backend** | [MirageJS](https://miragejs.com/) — client-side API mocking with models, factories, and seeds |
| **Deployment** | [Netlify](https://www.netlify.com/) with SPA redirect rules |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────┐
│                    Browser                       │
├─────────────────────────────────────────────────┤
│  React Router (Data Router)                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Loaders  │  │ Actions  │  │ Error Bounds  │  │
│  └────┬─────┘  └────┬─────┘  └───────────────┘  │
│       │              │                           │
│  ┌────▼──────────────▼────┐                      │
│  │      API Layer         │  (api.tsx)            │
│  │  getJobs, applyToJob,  │                      │
│  │  loginUser, etc.       │                      │
│  └────────────┬───────────┘                      │
│               │                                  │
│  ┌────────────▼───────────┐                      │
│  │  MirageJS Mock Server  │  (server.tsx)         │
│  │  Models: Job, User,    │                      │
│  │  Application, Favorite │                      │
│  │  50 seeded jobs,       │                      │
│  │  factory-generated     │                      │
│  └────────────────────────┘                      │
└─────────────────────────────────────────────────┘
```

### Key Design Decisions

- **Data Router Pattern**: Loaders fetch data _before_ render, enabling `<Suspense>` boundaries with deferred data (`defer()` + `<Await>`). No `useEffect` waterfalls.
- **Client-Side Mock API**: MirageJS intercepts `fetch` calls at the network level, meaning the API layer (`api.tsx`) writes standard REST calls that would work against a real backend with zero changes.
- **Scroll Restoration**: Each tab (Live / Applied) independently stores scroll position in `sessionStorage`, restoring it on back-navigation.
- **Auth Flow**: Login action stores credentials in `localStorage` → loaders check auth state → protected actions call `requireAuth()` → unauthorized users are redirected with context preserved.

---

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/) v18+

### Installation

```bash
# Clone the repository
git clone https://github.com/AdityaKumdale/ApexRecruit.git
cd ApexRecruit

# Install dependencies
bun install
# or: npm install

# Start development server
bun dev
# or: npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
bun run build
# or: npm run build
```

Output is generated in the `dist/` directory.

---

## 📁 Project Structure

```
src/
├── App.tsx                  # Router config & app entry point
├── api.tsx                  # REST API layer (fetch wrappers)
├── server.tsx               # MirageJS mock server (models, factories, routes)
├── utils.tsx                # Auth utilities (requireAuth, isAuthenticated)
├── Error.tsx                # Global error boundary
├── NotFound.tsx             # 404 page
│
├── components/
│   ├── MainLayout.tsx       # Root layout (header, footer, mobile nav drawer)
│   ├── JobCard.tsx          # Job listing card component
│   ├── Tab.tsx              # Live/Applied tab switcher with counts
│   └── Badge.tsx            # Reusable badge component
│
├── pages/
│   ├── Home.tsx             # Landing page with hero, stats, CTA sections
│   ├── JobListings.tsx      # Job board with search, tabs, infinite scroll
│   ├── JobDetail.tsx        # Single job view with apply action
│   ├── Login.tsx            # Login form with React Router action
│   ├── Signup.tsx           # Signup page
│   ├── Profile.tsx          # User profile page
│   ├── PostJob.tsx          # Post a job form
│   ├── About.tsx            # About us page
│   └── Contact.tsx          # Contact page
│
├── homeSections/
│   ├── RadarSection.tsx     # Animated radar scanner (Framer Motion)
│   ├── CTASection.tsx       # Call-to-action section
│   ├── LogoItem.tsx         # Trusted-by company logos
│   ├── PlatformInAction.tsx # Platform features showcase
│   ├── TeamSection.tsx      # Team members section
│   └── TestimonialsSection.tsx  # User testimonials
│
└── types/
    └── jobs.types.ts        # TypeScript type definitions
```

---

## 🔑 Demo Credentials

The MirageJS mock server comes pre-seeded with a test user:

| Field | Value |
|---|---|
| **Email** | `user@test.com` |
| **Password** | `123` |

Logging in enables the "Applied Jobs" tab and allows you to apply to jobs from the detail view.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/AdityaKumdale">Aditya Kumdale</a>
</p>
