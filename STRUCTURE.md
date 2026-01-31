# Project Structure Guide

A Next.js 16 template for building creative landing pages with GSAP animations, i18n support, and PWA capabilities.

---

## Directory Overview

```
src/
├── app/           # Next.js App Router (pages & routing)
├── components/    # Reusable UI components
├── modules/       # Page-level modules & layouts
├── providers/     # React Context providers
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── constants/     # App constants & config values
├── styles/        # Global SCSS styles & mixins
├── types/         # TypeScript type definitions
├── i18n/          # Internationalization config
├── graphql/       # GraphQL queries & mutations
├── services/      # API service layers
├── stores/        # Zustand state stores
└── api/           # API route helpers
```

---

## Key Directories

### `src/app/[locale]/`
Next.js App Router with **locale-based routing** for i18n.

| File | Purpose |
|------|---------|
| `layout.tsx` | Root layout with providers, fonts, and metadata |
| `page.tsx` | Homepage entry point |

**Adding new pages:**
```
src/app/[locale]/about/page.tsx      → /en/about, /vi/about
src/app/[locale]/blog/[slug]/page.tsx → /en/blog/my-post
```

---

### `src/components/`

```
components/
├── animation/     # GSAP-powered animation components
│   ├── Box/       # Animated container with scroll triggers
│   ├── Typo/      # Text animations (split text, reveal)
│   └── lenis.tsx  # Smooth scroll wrapper
├── ui/            # General UI components
│   ├── Modal/     # Modal dialogs
│   ├── Chart/     # Data visualizations
│   └── *.tsx      # Image, Toaster, Tooltip, etc.
├── form/          # Form inputs & validation
└── hocs/          # Higher-order components
```

**Usage:**
```tsx
import { Box } from '@/components/animation/Box';
import { ResponsiveImage } from '@/components/ui/responsive-image';
```

---

### `src/modules/`

Page-specific implementations and shared layouts.

```
modules/
├── pages/
│   └── LandingPage/
│       └── index.tsx    # Homepage content
├── layouts/
│   ├── PageLoader/      # Loading screen
│   └── PageTransition/  # Page transition animations
```

**Convention:** Each page has its own folder with an `index.tsx` entry point. Add page sections as separate files within the folder.

---

### `src/providers/`

React Context providers wrapped in a single `MainProviders` component.

| Provider | Purpose |
|----------|---------|
| `ChakraProvider` | UI theming & components |
| `WindowSizeProvider` | Responsive breakpoint context |
| `AssetProvider` | Image/asset preloading |
| `FontProvider` | Font loading state |
| `PageProvider` | Page transition state |
| `CursorProvider` | Custom cursor state |
| `AuthProvider` | Authentication state |

**All providers are auto-wrapped via `src/providers/index.tsx`**

---

### `src/hooks/`

| Hook | Purpose |
|------|---------|
| `useViewport` | Get current breakpoint (mobile/tablet/laptop) |
| `useWindowScreen` | Window dimensions |
| `useClickOutside` | Detect clicks outside element |
| `useDebounceChange` | Debounced value updates |
| `useToggle` | Boolean state toggle |

---

### `src/styles/`

Global SCSS with responsive mixins.

| File | Purpose |
|------|---------|
| `app.scss` | Main entry (imports all partials) |
| `_root.scss` | CSS custom properties |
| `_tool.scss` | SCSS mixins & functions |
| `_reboot.scss` | CSS reset |
| `_animation.scss` | Keyframe animations |

**Available Mixins:**
```scss
@include mobile { ... }     // max-width: 767px
@include tablet { ... }     // 768px - 1199px
@include laptop { ... }     // min-width: 1200px

// Dynamic sizing
width: dynamicOnWidth(100px);     // Scales with viewport width
height: dynamicOnHeight(50px);    // Scales with viewport height
```

---

### `src/constants/`

App-wide constants and configuration.

| File | Purpose |
|------|---------|
| `breakpoints.ts` | Responsive breakpoint values |
| `server-only.ts` | Server-side environment variables |

---

### `src/i18n/`

Internationalization with `next-intl`.

| File | Purpose |
|------|---------|
| `routing.ts` | Locale routing config |
| `request.ts` | Server-side locale detection |

**Translation files:** `/messages/en.json`, `/messages/vi.json`

---

## Quick Start

### Adding a New Page

1. Create page module:
   ```
   src/modules/pages/AboutPage/index.tsx
   ```

2. Create route:
   ```
   src/app/[locale]/about/page.tsx
   ```

3. Import and render:
   ```tsx
   import AboutPage from '@/modules/pages/AboutPage';
   export default function Page() {
     return <AboutPage />;
   }
   ```

### Adding Animations

Use the animation components from `@/components/animation/`:

```tsx
import { Box } from '@/components/animation/Box';
import { Heading } from '@/components/animation/Typo';

<Box animation="fadeUp" delay={0.2}>
  <Heading splitText reveal>Hello World</Heading>
</Box>
```

### Using Responsive Styles

```scss
.my-component {
  padding: 1rem;
  
  @include tablet {
    padding: 2rem;
  }
  
  @include laptop {
    padding: 3rem;
  }
}
```

---

## Environment Variables

Copy from `/envs/` to `.env.local`:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_APP_ENV` | Environment (development/staging/production) |
| `NEXT_PUBLIC_ANALYZE` | Enable bundle analyzer |
| `NEXT_PUBLIC_NOINDEX` | Add noindex meta tag |
