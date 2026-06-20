# POS Omni — Vue 3 Landing Page

A bold, colorful multi-industry Point of Sale landing page built with **Vue 3 + Vite**, following an MVC-inspired architecture.

## Tech Stack
- **Vue 3** (Composition API + `<script setup>`)
- **Vue Router 4** (hash-based, client-side routing)
- **Vite 5** (build tool)
- **No UI frameworks** — all custom CSS with scoped styles

## Project Structure

```
src/
├── models/
│   └── index.js              ← Pure data layer (all static content, config)
├── controllers/
│   └── index.js              ← Business logic as Vue composables
├── views/
│   ├── HomeView.vue          ← Landing page (composes all sections)
│   ├── FeaturesView.vue      ← Full features page
│   ├── PricingView.vue       ← Full pricing page
│   └── ContactView.vue       ← Contact / demo request page
├── components/
│   ├── NavBar.vue
│   ├── HeroSection.vue
│   ├── StatsBar.vue
│   ├── IndustriesSection.vue
│   ├── FeaturesSection.vue
│   ├── DashboardSection.vue
│   ├── TestimonialsSection.vue
│   ├── PricingSection.vue
│   ├── CtaSection.vue
│   └── SiteFooter.vue
├── assets/
│   └── styles/
│       └── global.css        ← Design tokens + shared base styles
├── router/
│   └── index.js              ← Vue Router config
├── App.vue                   ← Root component
└── main.js                   ← App entry point
```

## MVC Pattern

| Layer | Location | Responsibility |
|-------|----------|----------------|
| **Model** | `src/models/index.js` | All data — ticker items, industry cards, features, plans, testimonials |
| **View** | `src/views/*.vue` + `src/components/*.vue` | Rendering only — no business logic |
| **Controller** | `src/controllers/index.js` | Composables that manage state and side-effects |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build → dist/
npm run build

# Preview production build
npm run preview
```

## Customization

- **Brand name / copy** → `src/models/index.js`
- **Colors** → CSS variables in `src/assets/styles/global.css`
- **Add a new section** → create `src/components/MySection.vue`, add data to model, add to `HomeView.vue`
- **Add a new page** → create `src/views/MyView.vue`, add route to `src/router/index.js`
