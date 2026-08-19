# BioTrace — Food Recall Management System

A biotechnology-grade traceability registry for food safety recalls, built with modern web technologies and a clinical, science-inspired design system.

## Features

### Public Registry
- **Live recall feed** — notices stream in real-time via Supabase Realtime
- **Full-text search** — across product name, brand, recall number, batch codes, and hazard type
- **Filter by severity** — Class I / II / III (FDA-grade classification)
- **Filter by status** — Active / Ongoing / Completed / Terminated
- **2-column card grid** with product images, severity badges, and batch code tags
- **Animated scanning line** on every card for a high-tech data-processing feel
- **3D perspective background** with floating gradient orbs and perspective grid

### Admin Console (auth-gated)
- **Issue new recall notices** with 14 fields (number, date, product, brand, category, hazard, severity, status, batch codes, distribution, reason, contact, image)
- **Edit / delete** existing notices
- **Role-based access** — only users with the `admin` role in the `user_roles` table
- **Real-time propagation** — changes appear on the public feed instantly

### Authentication
- Email + password sign-in / sign-up
- Google OAuth via Lovable Cloud Auth
- Session persistence across page reloads

### Design System
- **Light / dark theme** toggle (sun/moon icon in header, persists to localStorage)
- **Glass morphism** cards with backdrop-blur and semi-transparent backgrounds
- **3D depth background** — CSS perspective grid, floating gradient orbs, animated drift
- **IBM Plex Sans** for UI text, **IBM Plex Mono** for codes, batch numbers, timestamps
- **Scanning line animation** — horizontal light beam sweeps across every card
- **Animated stat counters** — numbers count up from 0 when scrolled into view
- **Word-by-word heading reveal** — each word in the hero title animates in with 3D rotation
- **Staggered card entrance** — cards animate in sequence with 3D tilt
- **Hover effects** — cards lift, tilt in 3D, scale up; product titles glow; severity badges get colored shadows
- **Scroll-triggered reveals** — sections fade in as they enter the viewport

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (React 19 + Vite 8) |
| Language | TypeScript 5.8 (strict mode) |
| Styling | Tailwind CSS v4 + custom CSS animations |
| Components | shadcn/ui (37 components) + Radix UI |
| Animations | Framer Motion |
| Data | Supabase (PostgreSQL + Realtime + RLS) |
| Auth | Supabase Auth + Lovable Cloud Auth |
| Icons | Lucide React |
| Fonts | IBM Plex Sans + IBM Plex Mono |

## Project Structure

```
bio-trace-recall-main/
├── src/
│   ├── routes/
│   │   ├── __root.tsx          # Root layout: 3D bg, header, theme toggle, footer
│   │   ├── index.tsx           # Public registry: hero, features, filters, card feed
│   │   ├── auth.tsx            # Sign in / sign up page
│   │   └── _authenticated/
│   │       ├── route.tsx       # Auth gate
│   │       └── admin.tsx       # Admin console
│   ├── styles.css              # Design system, 3D background, scan animation
│   ├── components/ui/          # shadcn/ui components
│   ├── integrations/supabase/  # Supabase client, auth middleware, types
│   └── lib/                    # Utilities, error handling
├── supabase/migrations/        # Database schema, RLS, seed data
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → http://localhost:8080

# Build for production
npm run build
```

## Admin Access Setup

1. Sign up at `/auth`
2. Grant the admin role via SQL:
   ```sql
   INSERT INTO user_roles (user_id, role)
   VALUES ('<your-user-id>', 'admin');
   ```

## Design Highlights

### 3D Background
A fixed CSS perspective grid floats behind all content, with three animated gradient orbs drifting at different speeds. The grid has a `rotateX(60deg)` transform for depth perception.

### Scanning Line
Every card (recall notices, feature cards, loading skeletons) has a horizontal scanning line that sweeps left-to-right with a glowing leading edge. The animation is staggered per card and pauses on hover.

### Theme Toggle
Light and dark themes with full CSS custom property sets. The toggle button in the header shows an animated Sun/Moon icon swap. Theme preference persists to localStorage.

### Card Layout
2-column vertical grid with:
- Full-width image section at top (with severity/status badges floating on it)
- Content section with category, product name, reason
- Tag row with hazard type, distribution area, batch codes
- 3D tilt and lift on hover with perspective transforms

## License

Private project.
