# Design Guidelines: Corporate Immigration & Company Formation Services

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Hepstar.com's sophisticated corporate aesthetic combined with modern SaaS design patterns from Stripe and Linear. This creates a professional, trustworthy experience appropriate for legal/immigration services while maintaining visual engagement.

## Core Design Principles

1. **Professional Authority**: Establish immediate credibility through clean, confident design
2. **Progressive Disclosure**: Use smooth animations to reveal information strategically
3. **Trust Building**: Balance modern aesthetics with conservative corporate reliability
4. **Guided Journey**: Clear visual hierarchy directing users through services and conversion paths

---

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, professional, excellent readability
**Accent Font**: Playfair Display or Crimson Pro for elegant headlines

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Titles: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, font-normal, leading-relaxed
- Small Text/Labels: text-sm, font-medium

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Component internal padding: p-6, p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Card spacing: space-y-6, gap-8
- Grid gaps: gap-6 md:gap-8 lg:gap-12

**Container Strategy**:
- Full-width sections: w-full with max-w-7xl mx-auto px-6 md:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy content: max-w-4xl mx-auto

---

## Component Library

### Navigation
- Sticky header with backdrop blur (backdrop-blur-lg bg-white/90)
- Logo on left, navigation center/right, CTA button prominent
- Mobile: Hamburger menu with smooth slide-in drawer
- Navigation links with subtle underline animation on hover

### Hero Section
**Layout**: Full viewport height (min-h-screen), gradient background overlay
**Image**: Large professional hero image showing diverse business professionals or world map with connectivity lines (placed as background with gradient overlay)
**Content**: Centered or left-aligned with headline, subheadline, dual CTAs (primary + secondary)
**CTAs**: Primary button with blurred background (backdrop-blur-md bg-white/20), secondary outline button

### Service Showcase Cards
**Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
**Card Design**: 
- White background with subtle shadow (shadow-lg hover:shadow-2xl)
- Icon at top (80x80px, in colored circle background)
- Title, description, "Learn more" link
- Hover effect: slight lift (transform -translate-y-2) and shadow expansion
- Rounded corners: rounded-2xl
- Padding: p-8

### Interactive Tabbed Section (Client Types)
**Design**: Horizontal tab navigation with underline indicator that slides smoothly
**Tabs**: "Entrepreneurs" | "Startups" | "Investors" | "Families"
**Content Area**: Displays relevant services/packages with icons
**Layout**: Tab bar above, content grid below (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)

### Global Reach Section
**Visual**: Animated dot map or illustrated world map with connection lines
**Stats**: Overlay with key metrics (Countries Served, Successful Applications, Years Experience)
**Layout**: Map full-width background, stats in foreground cards

### Service Portfolio Grid
**Icons**: Use Heroicons for consistency
**Grid**: Masonry-style or standard grid showcasing visa types, company registration types
**Cards**: Compact design with icon, title, brief description
**Interaction**: Subtle scale on hover

### Partner/Client Logos
**Carousel**: Infinite auto-scroll marquee
**Design**: Grayscale logos that colorize on hover
**Layout**: Multiple rows if needed, seamless loop
**Logo sizing**: Consistent height ~60-80px

### Testimonials Carousel
**Layout**: Large card design with quote, client photo, name, company, country
**Navigation**: Dot indicators below, optional arrow navigation
**Design**: Elevated card with shadow, rounded corners
**Auto-advance**: Every 6 seconds with smooth fade transition

### Why Choose Us Section
**Grid**: grid-cols-1 md:grid-cols-3
**Cards**: Icon header, benefit title, description list
**Titles**: "For Your Success" | "For Your Business" | "For Peace of Mind"
**Visual treatment**: Gradient backgrounds or border accents

### Contact/Demo Form
**Layout**: Two-column on desktop (form left, contact info/map right)
**Form fields**: Name, Email, Company, Phone, Service Interest (dropdown), Message
**Styling**: Clean inputs with focus states, rounded-lg borders
**Submit button**: Large, prominent with loading state
**Additional elements**: Office hours, response time indicator, trust badges

### Footer
**Sections**: 
- Company info and brief description
- Quick Links (Services, About, Blog, Careers)
- Services breakdown
- Contact information
- Newsletter signup
- Social media links
- Trust indicators (Certifications, Memberships)
**Layout**: Multi-column grid, copyright bar at bottom

---

## Animation Guidelines

**Philosophy**: Subtle, professional animations that enhance rather than distract

**Scroll Animations** (using intersection observer):
- Fade-up on scroll: Elements start 20px below and opacity 0, animate to normal position
- Stagger children: Cards in grids animate sequentially with 100ms delay between each
- Apply to: Service cards, testimonials, feature sections

**Hover Animations**:
- Cards: Slight lift with shadow expansion (transition-all duration-300)
- Buttons: Scale 1.02 and subtle shadow increase
- Icons: Gentle rotate or bounce effect
- Logo carousel: Color transition from grayscale

**Transition Timing**: Use ease-in-out for most, ease-out for entrances

**Performance**: Limit animations to transform and opacity properties, use will-change sparingly

---

## Images

**Hero Image**: 
- Professional business setting with diverse team or abstract world connectivity visualization
- Dimensions: 1920x1080 minimum
- Treatment: Gradient overlay (dark to transparent) for text legibility
- Placement: Full-width background in hero section

**Service Section Icons**: 
- Use Heroicons or similar icon library
- Rendered as SVG with accent colors
- Contained in circular colored backgrounds

**Testimonial Photos**:
- Client headshots (circular crop)
- 200x200px minimum
- Professional photography style

**Global Reach Visualization**:
- World map illustration or data visualization
- Can be SVG animation showing connections/growth
- Background element with overlaid statistics

**Partner Logos**:
- Actual client/partner logos sourced from companies
- SVG format preferred for scalability
- Displayed in grayscale, color on hover

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px - Single column layouts, stacked navigation
- Tablet: 768px - 1024px - Two-column grids, condensed spacing
- Desktop: > 1024px - Full multi-column layouts, optimal spacing

**Mobile Specific**:
- Hero text scales down appropriately
- Hamburger menu with slide-in navigation
- Service cards stack vertically
- Tabbed content becomes accordion-style
- Carousel shows one item with swipe gestures
- Contact form stacks vertically

---

## Visual Hierarchy & Balance

**Section Structure Pattern**:
1. Section header (centered, large typography)
2. Subheader or description (centered, max-w-3xl)
3. Content grid/cards (balanced spacing)
4. Optional CTA at section bottom

**White Space Strategy**:
- Generous padding around sections (py-24 lg:py-32)
- Breathing room in cards (p-8)
- Clear separation between distinct sections using background color alternation (white/subtle gray)

**Focal Points**:
- Primary CTAs use strongest visual weight
- Service cards have equal visual weight
- Testimonials use social proof imagery for credibility

This design system creates a sophisticated, trustworthy corporate presence that guides users confidently through immigration and company formation services while maintaining visual interest through strategic animation and professional aesthetics.