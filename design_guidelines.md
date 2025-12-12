# Design Guidelines: Premium Black-Themed Portfolio for Abhishek Sharma

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium dark-themed portfolios and tech showcases (Apple's dark mode aesthetics, modern fintech platforms, and high-end agency sites). Focus on sophistication, minimalism, and fluid animations.

## Core Design Principles
- **Premium Minimalism**: Clean layouts with purposeful white space
- **Classy & Sophisticated**: High-end feel through restraint and polish
- **Animation-Driven**: Smooth, purposeful motion enhancing user experience
- **Glass Morphism**: Modern blur effects for depth and elegance

## Color Palette
- **Primary Background**: #0A0A0A (deep black)
- **Neon Accents**: Electric blue (#00D9FF) or purple (#8B5CF6) for highlights, CTAs, and glows
- **Text**: White (#FFFFFF) for headings, light gray (#A0A0A0) for body text
- **Card Backgrounds**: Semi-transparent dark (#1A1A1A with 40% opacity) with blur

## Typography
- **Primary Font**: Poppins or Space Grotesk for headings
- **Secondary Font**: Inter for body text
- **Hierarchy**:
  - Hero Name: 4xl-6xl (64-80px), bold, letter-spacing tight
  - Hero Subtitle: lg-xl (18-24px), regular weight
  - Section Headings: 2xl-3xl (32-40px), semi-bold
  - Body Text: base-lg (16-18px), regular
  - Card Titles: xl (20px), medium weight

## Layout System
**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl with px-6 to px-8

## Component Library

### Navigation
- Floating glass morphism navbar (backdrop-blur-lg, bg-black/20)
- Fixed position with smooth scroll hide/show behavior
- Logo left, minimal nav links center/right
- Smooth underline hover effect with neon accent

### Hero Section
- Full viewport height (min-h-screen)
- Centered content with generous vertical spacing
- Particle animation background (subtle floating particles)
- Two prominent CTAs side-by-side with glass effect buttons
- Neon glow on hover (box-shadow with accent color)

### Achievement Cards (6 cards)
- 2-column grid on desktop (grid-cols-1 md:grid-cols-2)
- Glass morphism cards with backdrop-blur
- Hover lift animation (transform translateY(-8px))
- Neon border glow on hover (border + box-shadow)
- Icon/checkmark + title + description layout
- Animate on scroll (fade-in + slide-up)

### Timeline (Work Experience)
- Vertical line with neon accent color
- 4 timeline nodes with connecting dots
- Alternating left-right content on desktop, single column mobile
- Cards animate in from side on scroll
- Company logo or icon + role + duration + description

### AI Products Cards
- 2-column grid with large interactive cards
- Prominent glow effect (stronger than achievement cards)
- Clickable with hover scale (transform scale(1.05))
- Icon + product name + short description
- "Learn More" link with arrow

### Contact Section
- Split layout: contact info left, form right (2-column on desktop)
- Glowing form fields with neon border on focus
- Floating label animation
- Email, phone with icons
- LinkedIn button with neon glow
- Form submit button with prominent neon accent

### Additional Elements
- **Scroll Progress Bar**: Thin neon line at top of viewport
- **Cursor Glow**: Subtle circular gradient following mouse (desktop only)
- **Page Transition**: Fade overlay with neon accent animation
- **Scroll Indicators**: Subtle down arrow with bounce animation in hero

## Animation Strategy
- **Scroll Animations**: Fade-in + slide-up for all cards (stagger by 100ms)
- **Parallax**: Subtle background movement (particles, gradients)
- **Hover Micro-interactions**: Lift, scale, glow for all interactive elements
- **Page Transitions**: 300-500ms fade with accent color wipe
- **Form Focus**: Smooth border glow expansion (200ms)
- Use Framer Motion for component animations, AOS for scroll triggers

## Responsive Behavior
- **Mobile (<768px)**: Single column, reduced spacing (py-12), smaller text scales
- **Tablet (768-1024px)**: 2-column grids, medium spacing
- **Desktop (>1024px)**: Full multi-column layouts, maximum spacing, cursor effects enabled

## Images
No hero background image needed - use particle animation background instead. All visual impact comes from glass morphism, neon accents, and animations. Icons throughout for achievements and timeline nodes.