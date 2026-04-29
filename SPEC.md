# AI Consulting Landing Page - Specification

## 1. Concept & Vision

A premium, trust-building landing page for an AI consulting firm targeting businesses. The design conveys **intelligent sophistication** — clean, modern aesthetics with subtle futuristic elements that don't overwhelm. The page should feel like a confident, knowledgeable partner who simplifies AI complexity. Think: "Your gateway to AI transformation, made simple."

## 2. Design Language

### Aesthetic Direction
**Minimal Tech Premium** — Inspired by Stripe, Linear, and Vercel. Dark mode with subtle gradients, sharp typography, and generous whitespace. Conveys technical expertise while remaining approachable.

### Color Palette
```
Primary:        #6366F1 (Indigo - trust, intelligence)
Primary Light:  #818CF8 (Indigo light - hover states)
Primary Dark:   #4F46E5 (Indigo dark - pressed states)
Secondary:      #0EA5E9 (Sky blue - innovation)
Accent:         #10B981 (Emerald - growth, success)
Background:     #0F172A (Slate 900 - dark base)
Surface:        #1E293B (Slate 800 - cards)
Surface Light:  #334155 (Slate 700 - borders)
Text Primary:   #F8FAFC (Slate 50 - headings)
Text Secondary: #94A3B8 (Slate 400 - body)
Gradient:       Linear from #6366F1 to #0EA5E9
```

### Typography
- **Headings:** Inter (700, 600) — clean, professional, excellent readability
- **Body:** Inter (400, 500) — consistent, modern
- **Fallback:** system-ui, -apple-system, sans-serif
- **Scale:** 14px base, 1.5 line-height, modular scale 1.25

### Spatial System
- Base unit: 8px
- Section padding: 96px vertical, 24px horizontal
- Card padding: 32px
- Gap between elements: 16px / 24px / 32px
- Max content width: 1200px
- Border radius: 8px (cards), 12px (buttons), 16px (large containers)

### Motion Philosophy
- **Entrance animations:** Fade up with stagger (400ms ease-out, 100ms stagger)
- **Hover states:** Scale 1.02 with 200ms transition
- **Buttons:** Background color transition 200ms
- **Scroll reveals:** IntersectionObserver-based, animate once on enter
- **No motion preference:** Respects prefers-reduced-motion

### Visual Assets
- **Icons:** Lucide React (consistent, modern line icons)
- **Decorative:** Subtle gradient orbs, grid patterns, glowing effects
- **No stock photos** — Use abstract geometric shapes and gradients

## 3. Layout & Structure

### Page Flow
1. **Navigation** — Fixed, transparent → solid on scroll
2. **Hero** — Full viewport, bold statement, immediate value prop
3. **Social Proof** — Trusted by logos (building credibility)
4. **Services** — What we offer (3-4 core services)
5. **Benefits** — Why AI / value proposition
6. **Use Cases** — Industries and applications
7. **Process** — How it works (3-step journey)
8. **Testimonials** — Client success stories
9. **CTA Section** — Final conversion push
10. **Footer** — Contact info, links

### Responsive Strategy
- Mobile first, breakpoints at 640px, 768px, 1024px, 1280px
- Single column on mobile, expand to 2-4 columns on larger screens
- Navigation collapses to hamburger on mobile
- Font sizes scale down 15% on mobile

## 4. Features & Interactions

### Navigation
- Logo on left, nav links center/right
- Smooth scroll to sections on click
- Active section highlighting
- Mobile: slide-in drawer from right
- CTA button always visible ("Get Started")

### Hero Section
- Animated gradient background with subtle movement
- Main headline: Large, impactful statement
- Subheadline: 1-2 sentences explaining value
- Primary CTA: "Start Your AI Journey" 
- Secondary CTA: "View Our Services"
- Floating decorative elements

### Services Cards
- 3-4 cards in grid layout
- Icon + title + description
- Hover: lift effect with glow
- Click: smooth scroll to more info or modal

### Benefits Section
- Large statistics/numbers with animation
- Icon + text pairs
- Visual hierarchy guides the eye

### Use Cases
- Industry badges/tags
- Expandable case examples
- Before/after transformation concept

### Process Section
- 3 steps in horizontal timeline
- Numbered steps with connecting line
- Brief description per step
- Step icons

### Testimonials
- Client quote cards
- Company logo placeholder
- Star ratings
- Carousel or grid layout

### Contact/CTA Form
- Name, email, company, message fields
- Validation with helpful error messages
- Success state with confirmation
- "Ready to Transform Your Business?" messaging

### Footer
- Company info
- Quick links
- Contact details
- Social links (optional)

## 5. Component Inventory

### Button
- **Variants:** Primary, Secondary, Ghost
- **States:** Default, Hover (scale + color), Active (pressed), Disabled (opacity 50%)
- **Sizes:** Small (32px), Medium (40px), Large (48px)

### Card
- Background: Surface color
- Border: 1px Surface Light
- Border radius: 12px
- Padding: 24px
- States: Default, Hover (glow + lift)

### Section
- Full-width container
- Inner max-width container
- Consistent vertical padding

### Input Field
- Background: Surface
- Border: 1px Surface Light → Primary on focus
- Border radius: 8px
- States: Default, Focus (ring), Error (red border), Disabled

### Badge/Tag
- Pill shape, small text
- Various color variants

### Navigation
- Sticky positioning
- Backdrop blur on scroll

## 6. Technical Approach

### Stack
- **Build:** Vite 5.x
- **Framework:** React 18.x
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 3.x
- **Icons:** Lucide React
- **Animations:** CSS animations + Framer Motion for complex sequences
- **Routing:** Single page (no routing needed)
- **State:** React useState for forms/interactions

### File Structure
```
src/
├── components/
│   ├── ui/           (Button, Card, Input, Badge)
│   ├── layout/       (Nav, Footer, Section)
│   └── sections/     (Hero, Services, Benefits, etc.)
├── hooks/            (useScrollPosition, useInView)
├── utils/            (cn helper, etc.)
├── data/             (content constants)
├── App.tsx
├── main.tsx
└── index.css
```

### Performance
- Lazy load below-fold sections
- Optimize images (if any)
- CSS animations over JS where possible
- Minimal bundle size

### Accessibility
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Color contrast WCAG AA compliant
