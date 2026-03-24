---
name: frontend-ui
description: Patterns for building visually stunning React + Tailwind marketing and landing pages with purposeful animation and responsive design
user_invocable: true
---

# Frontend UI Skill — Landing & Marketing Pages

## Goal
Build landing and marketing pages that are visually distinctive, fast-loading, responsive, and conversion-optimized. Every page should feel intentional, polished, and memorable.

---

## Architecture Layers

### Page Layer
- Single-page scroll with distinct sections
- Each section is a self-contained component
- Sections orchestrated by scroll position and viewport visibility
- App.jsx composes sections in order — no routing needed for single landing pages

### Section Layer
- **Hero** — first impression, value proposition, CTA
- **Features** — product capabilities in a grid
- **Testimonials** — social proof, trust signals
- **CTA** — conversion-focused call to action
- **Footer** — navigation, legal, social links

### Element Layer (Shared UI)
- `Container` — consistent max-width and padding wrapper
- `SectionHeading` — tag + title + subtitle pattern
- `Button` — variant-based (primary, secondary, ghost)
- `Badge` — small pill labels
- `AnimatedSection` — scroll-triggered reveal wrapper

---

## Component Design Rules

### Data-Driven Sections
- Section components receive content as props or import from data files
- Never hardcode marketing copy inside component logic
- Keep data in `src/data/` as simple arrays of objects

### Shared Patterns
- `Container`: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- `SectionHeading`: small colored tag badge above, large bold title, muted subtitle below
- `Button`: use variant prop (`primary | secondary | ghost`), not separate components
- Each component file stays under 150 lines — extract sub-components if larger

### Component Hierarchy
- Atoms: Button, Badge, Container, SectionHeading
- Molecules: FeatureCard, TestimonialCard, NavLink
- Organisms: Hero, Features, Testimonials, CTA, Footer, Navbar

---

## Responsive Design Patterns

### Mobile-First Approach
- Write base styles for mobile (375px), layer up with breakpoints
- Tailwind breakpoints: `sm` (640), `md` (768), `lg` (1024), `xl` (1280)

### Common Responsive Patterns
- **Grids**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for cards
- **Hero text**: `text-4xl sm:text-5xl lg:text-6xl` for headlines
- **Navigation**: hamburger on mobile, horizontal links on `md+`
- **Sections**: `py-16 sm:py-20 lg:py-24` for vertical rhythm
- **Images**: full-width on mobile, constrained on desktop

### Test Viewports
- 375px (mobile)
- 768px (tablet)
- 1280px (desktop)

---

## Animation Patterns

### Scroll-Triggered Reveals
- Use Framer Motion's `useInView` with `once: true`
- Default animation: fade up from 30-40px, spring physics
- Wrap sections in `AnimatedSection` component
- Trigger margin: `-100px` so animations start slightly before visible

### Staggered Entrances
- Use `staggerChildren: 0.08-0.1` for card grids
- Hero cascade: badge → headline → subtitle → CTA buttons

### Hover Interactions
- Cards: `translateY(-2px)` + shadow increase on hover
- Buttons: `scale(1.02)` on hover, `scale(0.98)` on tap
- Use CSS transitions for hover states, Framer Motion for scroll reveals

### Motion Decisions
- CSS `transition` for: hover states, color changes, simple transforms
- Framer Motion for: scroll-triggered entrances, stagger, layout animations
- Respect `prefers-reduced-motion`: disable animations for accessibility

### CTA Attention
- Subtle glow or pulse on primary CTA button
- Use `animate` with infinite loop for gentle attention-drawing

---

## Tailwind CSS 4 Best Practices

### Configuration
- Use `@tailwind base; @tailwind components; @tailwind utilities;` in CSS
- Use `tailwind.config.js` for design tokens and theme extensions
- Use PostCSS with `postcss.config.js` (tailwindcss + autoprefixer)
- Set `darkMode: 'class'` in config for class-based dark mode toggle

### Patterns
- Gradients: `bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500`
- Glassmorphism: `backdrop-blur-xl bg-white/10 border border-white/20`
- Section spacing: `py-20` or `py-24` consistently
- Card gaps: `gap-6` or `gap-8`
- Never use `@apply` except for base resets
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

### Dark Mode
- Use `dark:` prefix on all color utilities
- Dark mode is NOT just inverted — it has its own personality
- Dark backgrounds: slate-900, slate-950
- Dark surfaces: slate-800, slate-850
- Reduce saturation slightly in dark mode for comfort

---

## Visual Design Principles

### Color
- 60-30-10 rule: 60% neutral, 30% primary, 10% accent
- Consistent meaning: green=success, red=error, indigo=primary action
- Gradients for hero backgrounds and CTA sections
- Subtle opacity layers for depth

### Typography
- One font family (Inter), max 2 weights visible per section
- Clear hierarchy: one dominant element per section
- Line height: 1.5 body, 1.2 headings
- Max ~65 characters per line for readability

### Spatial Composition
- Generous whitespace between sections (py-20 to py-24)
- Group related elements tightly, separate unrelated ones boldly
- Consistent spacing rhythm using Tailwind's scale (2, 4, 6, 8, 12, 16)

### Conversion
- Value proposition visible above the fold in under 5 seconds
- Social proof positioned near CTA for trust reinforcement
- One primary action per viewport — don't compete for attention
- CTA button should be the most visually prominent element

---

## Performance

- Lazy load images below the fold
- Use CSS animations over JS where possible for simple transitions
- Font loading: `font-display: swap` to prevent FOIT
- Minimize Framer Motion bundle: import only what you use
- Respect `prefers-reduced-motion` media query

---

## Quality Checklist

- [ ] Responsive at 375px, 768px, 1280px
- [ ] Dark mode looks intentional, not broken
- [ ] Scroll animations trigger once, smoothly
- [ ] All interactive elements have hover/focus/active states
- [ ] Typography hierarchy is clear per section
- [ ] Spacing is consistent throughout
- [ ] No console errors or warnings
- [ ] Page loads fast (no layout shifts)
