# Antematter Brand & Design System Guidelines

> **Version:** 1.0  
> **Last Updated:** December 24, 2025  
> **Purpose:** This document serves as the definitive guide for maintaining visual consistency across all Antematter digital products and marketing materials.

---

## Table of Contents

1. [Brand Overview](#1-brand-overview)
2. [Color System](#2-color-system)
3. [Typography](#3-typography)
4. [Spacing & Layout](#4-spacing--layout)
5. [Components](#5-components)
6. [Iconography & Graphics](#6-iconography--graphics)
7. [Imagery Guidelines](#7-imagery-guidelines)
8. [Copywriting Style](#8-copywriting-style)
9. [CSS Variables Reference](#9-css-variables-reference)
10. [Do's and Don'ts](#10-dos-and-donts)

---

## 1. Brand Overview

### Brand Essence

Antematter is a boutique AI engineering consultancy that bridges the gap between experimental AI and production-ready solutions. The brand identity reflects:

- **Technical Excellence**: Deep expertise in GenAI and engineering discipline
- **Sophisticated Minimalism**: Clean, editorial design with purposeful restraint
- **Organic Modernity**: Earthy, natural tones combined with cutting-edge technology
- **Confident Authority**: Bold statements backed by proven results

### Design Philosophy

The Antematter visual identity is built on these core principles:

1. **Sharp Precision**: Square corners on cards and containers convey professionalism and precision
2. **Generous Breathing Room**: Abundant whitespace creates a premium, unhurried experience
3. **Two-Tone Harmony**: Cream and olive create a distinctive, memorable palette
4. **Technical Credibility**: Monospace typography accents reinforce technical expertise
5. **Organic Warmth**: Natural, earthy colors soften the technical nature of the content

---

## 2. Color System

### Primary Palette

The primary palette forms the foundation of all Antematter designs. These colors should dominate every design.

#### Olive Dark (Primary Brand Color)
```
Hex: #1A2602
RGB: 26, 38, 2
HSL: 80°, 90%, 8%
```
**Usage:** Primary headings, filled CTA buttons, testimonial card backgrounds, footer background, navigation text, body text accents.

#### Olive (Secondary Brand Color)
```
Hex: #36382E
RGB: 54, 56, 46
HSL: 72°, 10%, 20%
```
**Usage:** Secondary headings, icon fills, checkmark colors, subtle text variations.

#### Lime/Chartreuse (Accent Color)
```
Hex: #CCFF00
RGB: 204, 255, 0
HSL: 72°, 100%, 50%
```
**Usage:** Statistics numbers, accent highlights, button text on dark backgrounds, hover states, active link underlines, pill borders, form accents.

#### Cream (Background Primary)
```
Hex: #f8f8f6
RGB: 248, 248, 246
HSL: 60°, 12%, 97%
```
**Usage:** Primary page background, light section backgrounds, creates the signature warm, inviting feel.

### Secondary Palette

#### Olive Muted
```
Hex: #737868
RGB: 115, 120, 104
HSL: 79°, 7%, 44%
```
**Usage:** Secondary text, muted elements, placeholder text, less prominent information.

#### Beige/Warm Gray
```
Hex: #E8E4DC
RGB: 232, 228, 220
HSL: 40°, 21%, 89%
```
**Usage:** Alternate section backgrounds, category pills, subtle dividers, hover backgrounds.

#### Cream Dark
```
Hex: #F5F4EF
RGB: 245, 244, 239
HSL: 50°, 26%, 95%
```
**Usage:** Slightly darker background sections, card hover states, subtle depth.

#### Border Gray
```
Hex: #E0DDD5
RGB: 224, 221, 213
HSL: 44°, 18%, 86%
```
**Usage:** Card borders, divider lines, table borders, subtle separations.

### Neutral Palette

#### Black
```
Hex: #1A1A1A
RGB: 26, 26, 26
HSL: 0°, 0%, 10%
```
**Usage:** Footer background, dark sections, high-contrast text needs.

#### White
```
Hex: #E9E9D8
RGB: 233, 233, 216
HSL: 60°, 28%, 88%
```
**Usage:** Card backgrounds, text on dark backgrounds, clean content areas.

---

## 3. Typography

### Font Families

#### Primary: Inter
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```
**Character:** Clean, highly legible, modern sans-serif designed for screens.  
**Usage:** Headings, body text, navigation labels, most UI text.  
**Weights Used:** 400 (Regular), 500 (Medium), 600 (Semi-bold)

#### Accent: Fragment Mono
```css
font-family: 'Fragment Mono', 'SF Mono', 'Monaco', 'Inconsolata', monospace;
```
**Character:** Technical, precise, distinctive monospace font.  
**Usage:** CTA buttons, labels, navigation items (optional), meta information, code snippets.  
**Weights Used:** 400 (Regular)

### Type Scale

#### Display & Headings

| Name | Size | Weight | Line Height | Letter Spacing | Font | Min Width |
|------|------|--------|-------------|----------------|------|-----------|
| **H1** | 64px | Regular | 117% | -1.8px | Inter | 1200px |
| **H2** | 54px | Regular | 62px | -1.4px | Inter | 1200px |
| **H3** | 36px | Regular | 44px | -1.4px | Inter | 1200px |
| **H4** | 24px | Regular | 36px | -1.2px | Inter | 1200px |
| **H5** | 20px | Regular | 28px | -1px | Inter | 1200px |
| **H6** | 16px | Semibold | 1.4em | -0.2em | Inter | 1200px |

#### Body Text

| Name | Size | Weight | Line Height | Font | Min Width |
|------|------|--------|-------------|------|-----------|
| **Body** | 18px | Regular | 26px | Inter | 1200px |
| **Body Small** | 16px | Regular | 24px | Inter | 1200px |
| **Button Label** | 15px | Medium | 24px | Inter | 1200px |

#### Special Text Styles

| Name | Size | Weight | Line Height | Letter Spacing | Transform | Font |
|------|------|--------|-------------|----------------|-----------|------|
| **CTA Button** | 12-13px | 400 | 1.2 | 0.1em | UPPERCASE | Fragment Mono |
| **Label** | 11-12px | 500 | 1.3 | 0.05em | UPPERCASE | Fragment Mono |
| **Statistic Number** | 56-64px | 400 | 1.0 | -0.02em | — | Inter |
| **Statistic Label** | 14px | 400 | 1.4 | 0 | — | Inter |
| **Nav Link** | 14-15px | 400 | 1.4 | 0 | — | Inter |
| **Meta/Date** | 12-13px | 400 | 1.4 | 0 | — | Inter |

### Typography Best Practices

1. **Headline Case:** Use Title Case for main headings (e.g., "Ways To Work With Antematter")
2. **Sentence Case:** Use sentence case for body text and descriptions
3. **Italic Emphasis:** Use italics sparingly for key terms within headlines (e.g., "*AI-Ready*")
4. **Punctuation:** End standalone headlines with a period for authority (e.g., "Build AI Agents that matter.")
5. **Line Length:** Aim for 60-75 characters per line for optimal readability
6. **Hierarchy:** Maintain clear visual hierarchy—never use more than 3 levels of text prominence per section

---

## 4. Spacing & Layout

### Spacing Scale

The spacing system is based on a 4px base unit, creating consistent rhythm throughout designs.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-0` | 0 | Reset |
| `--space-1` | 4px | Minimal gaps, inline spacing |
| `--space-2` | 8px | Tight spacing, icon gaps |
| `--space-3` | 12px | Small component padding |
| `--space-4` | 16px | Default padding, gaps |
| `--space-5` | 20px | Component margins |
| `--space-6` | 24px | Card internal spacing |
| `--space-8` | 32px | Section element gaps |
| `--space-10` | 40px | Card padding |
| `--space-12` | 48px | Between content blocks |
| `--space-16` | 64px | Section padding |
| `--space-20` | 80px | Major section spacing |
| `--space-24` | 96px | Hero section padding |
| `--space-32` | 128px | Extra large spacing |

### Layout Grid

#### Container
```css
max-width: 1280px;
margin: 0 auto;
padding-left: 24px;  /* Mobile */
padding-right: 24px; /* Mobile */

@media (min-width: 768px) {
  padding-left: 40px;
  padding-right: 40px;
}

@media (min-width: 1024px) {
  padding-left: 80px;
  padding-right: 80px;
}
```

#### Column Layouts

| Layout | Use Case |
|--------|----------|
| **1 Column** | Hero sections, article content, testimonials |
| **2 Column (50/50)** | Hero with image, testimonials with photo |
| **2 Column (60/40)** | Content with sidebar, feature highlights |
| **3 Column** | Pricing cards, feature grids, article cards |
| **4 Column** | Statistics row, icon grids |

#### Section Spacing

| Section Type | Top Padding | Bottom Padding |
|--------------|-------------|----------------|
| **Hero** | 80-120px | 80-120px |
| **Content Section** | 64-80px | 64-80px |
| **Card Grid** | 48-64px | 48-64px |
| **Footer** | 64px | 48px |
| **Newsletter Banner** | 48px | 48px |

### Responsive Breakpoints

| Name | Width | Usage |
|------|-------|-------|
| **Mobile** | < 640px | Single column, stacked layouts |
| **Tablet** | 640px - 1023px | 2-column grids, adjusted spacing |
| **Desktop** | 1024px - 1279px | Full layouts, 3-column grids |
| **Large Desktop** | ≥ 1280px | Max-width container, optimal reading |

---

## 5. Components

### Buttons

#### Primary Button (Filled)
The primary action button uses the olive dark background with lime text.

```css
.btn-primary {
  background-color: #3D4D2C;
  color: #D4E157;
  font-family: 'Fragment Mono', monospace;
  font-size: 12px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 14px 28px;
  border: 1px solid #3D4D2C;
  border-radius: 9999px; /* Fully rounded / pill shape */
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: #4A5C35;
  border-color: #4A5C35;
}
```

#### Secondary Button (Outlined)
The secondary button is outlined with olive dark border.

```css
.btn-secondary {
  background-color: transparent;
  color: #3D4D2C;
  font-family: 'Fragment Mono', monospace;
  font-size: 12px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 14px 28px;
  border: 1px solid #3D4D2C;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background-color: #3D4D2C;
  color: #D4E157;
}
```

#### Ghost Button (On Dark Backgrounds)
For use on dark olive or black backgrounds.

```css
.btn-ghost {
  background-color: transparent;
  color: #D4E157;
  font-family: 'Fragment Mono', monospace;
  font-size: 12px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 12px 24px;
  border: 1px solid #D4E157;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-ghost:hover {
  background-color: #D4E157;
  color: #3D4D2C;
}
```

### Pills & Badges

#### Announcement Pill
Used for promotional banners or announcements in the hero section.

```css
.pill-announcement {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(212, 225, 87, 0.1);
  border: 1px solid #D4E157;
  color: #3D4D2C;
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 400;
  padding: 8px 16px;
  border-radius: 9999px;
}

.pill-announcement .arrow {
  color: #D4E157;
}
```

#### Status Badge (Popular, Featured, etc.)
Used to highlight special items like popular pricing plans.

```css
.badge-status {
  display: inline-block;
  background-color: #D4E157;
  color: #3D4D2C;
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 4px 10px;
  border-radius: 4px;
}
```

#### Category Tag
Used for article categories and filtering.

```css
.tag-category {
  display: inline-block;
  background-color: #E8E4DC;
  color: #454D36;
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 4px;
}
```

### Cards

#### Base Card
All cards share these foundational styles. Note the sharp corners.

```css
.card {
  background-color: #FFFFFF;
  border: 1px solid #E0DDD5;
  border-radius: 0; /* Sharp corners - signature style */
  padding: 32px;
}
```

#### Pricing Card
```css
.card-pricing {
  background-color: #FFFFFF;
  border: 1px solid #E0DDD5;
  border-radius: 0;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card-pricing .title {
  font-size: 20px;
  font-weight: 500;
  color: #3D4D2C;
}

.card-pricing .price {
  font-size: 36px;
  font-weight: 500;
  color: #3D4D2C;
}

.card-pricing .price-period {
  font-size: 14px;
  font-weight: 400;
  color: #6B7D4A;
}

.card-pricing .feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.card-pricing .feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 14px;
  color: #3D4D2C;
  padding: 8px 0;
}

.card-pricing .feature-list li::before {
  content: '✓';
  color: #454D36;
  font-weight: 600;
}
```

#### Testimonial Card (Dark)
```css
.card-testimonial {
  background-color: #3D4D2C;
  border-radius: 0;
  padding: 40px;
  color: #FFFFFF;
}

.card-testimonial .quote-icon {
  font-size: 32px;
  color: #D4E157;
  margin-bottom: 24px;
}

.card-testimonial .quote-text {
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 32px;
}

.card-testimonial .author-name {
  font-size: 16px;
  font-weight: 500;
}

.card-testimonial .author-title {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}
```

#### Article Card
```css
.card-article {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-article .image {
  width: 100%;
  aspect-ratio: 16/10;
  object-fit: cover;
  border-radius: 0;
}

.card-article .meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: #6B7D4A;
}

.card-article .title {
  font-size: 18px;
  font-weight: 500;
  color: #3D4D2C;
  line-height: 1.4;
}

.card-article .title:hover {
  text-decoration: underline;
}
```

### Form Elements

#### Input Field
```css
.input {
  width: 100%;
  background-color: transparent;
  border: 1px solid #6B7D4A;
  border-radius: 6px;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: inherit;
  transition: border-color 0.2s ease;
}

.input::placeholder {
  color: rgba(107, 125, 74, 0.7);
}

.input:focus {
  outline: none;
  border-color: #D4E157;
}

/* On dark backgrounds */
.input--dark {
  border-color: rgba(250, 249, 246, 0.3);
  color: #FAF9F6;
}

.input--dark::placeholder {
  color: rgba(250, 249, 246, 0.5);
}

.input--dark:focus {
  border-color: #D4E157;
}
```

### Navigation

#### Header
```css
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #FAF9F6;
  padding: 16px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #3D4D2C;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__nav-link {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #3D4D2C;
  text-decoration: none;
  transition: color 0.2s ease;
}

.header__nav-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
```

### Statistics Display

```css
.stat {
  text-align: left;
}

.stat__number {
  font-family: 'Inter', sans-serif;
  font-size: 56px;
  font-weight: 400;
  color: #6B7D4A;
  line-height: 1;
}

.stat__number .plus {
  color: #D4E157;
}

.stat__label {
  font-size: 14px;
  font-weight: 400;
  color: #3D4D2C;
  margin-top: 8px;
}
```

### Dividers

```css
.divider {
  border: none;
  border-top: 1px solid #E0DDD5;
  margin: 0;
}

.divider--dark {
  border-color: rgba(250, 249, 246, 0.1);
}
```

---

## 6. Iconography & Graphics

### Icon Style

- **Style:** Outlined, minimal stroke weight (1.5-2px)
- **Size:** 16px, 20px, 24px (consistent sizing within context)
- **Color:** Inherits text color or uses olive tones

### Common Icons

| Icon | Usage | Notes |
|------|-------|-------|
| **Checkmark** | Feature lists, confirmations | Olive color `#454D36` |
| **Arrow Right** | CTAs, links, navigation | Often with hover animation |
| **Arrow Left/Right** | Carousel navigation | Circular outlined container |
| **Quote/Speech** | Testimonials | Stylized quotation marks |
| **Logo Icon** | Favicon, compact branding | Geometric shape |

### Brand Graphics

#### 3D Geometric Shape (Hero)
The hero section features a distinctive 3D layered cube/hexagonal form:
- Multiple translucent layers
- Olive/green color palette with varying opacities
- Subtle rotation/perspective
- Creates depth and technical sophistication

#### Decorative Pattern (Optional)
- Subtle grid or line patterns can be used sparingly
- Always in muted, low-contrast tones
- Never overwhelming the content

---

## 7. Imagery Guidelines

### Photography Style

#### Primary Characteristics
1. **Abstract & Artistic:** Blurred motion, intentional imperfection
2. **Warm Color Grading:** Slightly warm or neutral tones
3. **Technical Subjects:** Server rooms, cables, technology infrastructure
4. **High Contrast:** Bold visual impact with rich blacks and bright highlights
5. **Human Element:** When people appear, focus on collaboration and expertise

#### Image Treatment
- **No rounded corners** on images in cards (matches sharp corner aesthetic)
- **Subtle color overlays** when needed for text legibility
- **Avoid stock photo clichés** (no handshakes, pointing at screens, etc.)

### Do's for Imagery
- ✅ Use high-quality, professional photography
- ✅ Prefer abstract or conceptual technical imagery
- ✅ Ensure sufficient contrast for overlaid text
- ✅ Maintain consistent cropping and aspect ratios
- ✅ Use images that evoke innovation and precision

### Don'ts for Imagery
- ❌ Generic stock photos with forced smiles
- ❌ Over-saturated or artificially enhanced colors
- ❌ Busy backgrounds that compete with content
- ❌ Low-resolution or pixelated images
- ❌ Inconsistent aspect ratios within the same section

---

## 8. Copywriting Style

### Voice & Tone

#### Voice Attributes
| Attribute | Description |
|-----------|-------------|
| **Confident** | We state facts, not hopes. We know our value. |
| **Direct** | Short sentences. No fluff. Get to the point. |
| **Technical but Accessible** | We explain complex AI simply without dumbing it down. |
| **Results-Oriented** | Focus on outcomes and impact, not just features. |
| **Human** | Warm and approachable, never robotic or corporate. |

#### Tone by Context
| Context | Tone |
|---------|------|
| **Hero Headlines** | Bold, authoritative, inspirational |
| **Body Copy** | Informative, clear, conversational |
| **CTAs** | Direct, action-oriented, urgent without being pushy |
| **Testimonials** | Authentic, specific, credible |
| **Error Messages** | Helpful, reassuring, solution-focused |

### Writing Patterns

#### Headlines
- **Statement Format:** "Build AI Agents that matter."
- **Two-Line Split:** "Ways To Work / With Antematter"
- **Emphasis with Italics:** "Ideas and Insights for *AI-Ready* Companies."
- **Question Implicit:** Headlines that make readers think

#### Statistics Presentation
```
55+
Engineers
```
- Large number with "+" suffix
- Simple, single-word label below
- Always specific and verifiable

#### Pricing Display
```
$5,000 One time fee
$5,000 - $30,000
$3,000 / Team member per month
```
- Clear, upfront pricing
- Pricing qualifier in smaller text

#### Feature Lists
- Start with action verbs when possible
- Use parallel structure
- Be specific, not vague
- Each item should be scannable

**Good Examples:**
- ✅ "120-day transformation roadmap"
- ✅ "Free prototype in 1 week"
- ✅ "Data integrity & compliance guaranteed"

**Bad Examples:**
- ❌ "Comprehensive solutions"
- ❌ "Best-in-class service"
- ❌ "Synergistic outcomes"

### Call-to-Action Patterns

| Primary CTA | Secondary CTA | Tertiary CTA |
|-------------|---------------|--------------|
| BOOK A STRATEGY CALL | READ MORE | Learn more → |
| GET STARTED | VIEW CASE STUDY | See all → |
| SUBMIT | CONTACT US | Details |

### Brand-Specific Terms

| Term | Usage |
|------|-------|
| **Antematter** | Company name, always capitalized |
| **Antedote** | Newsletter name (play on antidote) |
| **AI-Ready** | Describes companies prepared for AI adoption |
| **GenAI** | Generative AI (acceptable abbreviation) |

---

## 9. CSS Variables Reference

Use these CSS custom properties to maintain consistency across implementations.

```css
:root {
  /* ================================
     COLOR TOKENS
     ================================ */
  
  /* Primary Colors */
  --color-olive-dark: #3D4D2C;
  --color-olive: #454D36;
  --color-olive-muted: #6B7D4A;
  --color-lime: #D4E157;
  --color-lime-light: rgba(212, 225, 87, 0.1);
  --color-lime-hover: #DCE75F;
  
  /* Background Colors */
  --color-cream: #FAF9F6;
  --color-cream-dark: #F5F4EF;
  --color-beige: #E8E4DC;
  --color-white: #FFFFFF;
  --color-black: #1A1A1A;
  
  /* Border Colors */
  --color-border: #E0DDD5;
  --color-border-dark: rgba(250, 249, 246, 0.1);
  
  /* ================================
     TYPOGRAPHY TOKENS
     ================================ */
  
  /* Font Families */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'Fragment Mono', 'SF Mono', 'Monaco', 'Inconsolata', monospace;
  
  /* Font Sizes */
  --text-xs: 11px;
  --text-sm: 12px;
  --text-base: 14px;
  --text-md: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 28px;
  --text-4xl: 36px;
  --text-5xl: 44px;
  --text-6xl: 48px;
  --text-7xl: 56px;
  
  /* Font Weights */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  
  /* Line Heights */
  --leading-none: 1;
  --leading-tight: 1.1;
  --leading-snug: 1.25;
  --leading-normal: 1.4;
  --leading-relaxed: 1.6;
  --leading-loose: 1.7;
  
  /* Letter Spacing */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.05em;
  --tracking-wider: 0.1em;
  
  /* ================================
     SPACING TOKENS
     ================================ */
  
  --space-0: 0;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-32: 128px;
  
  /* ================================
     BORDER TOKENS
     ================================ */
  
  --radius-none: 0;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-full: 9999px;
  
  --border-width: 1px;
  
  /* ================================
     SHADOW TOKENS
     ================================ */
  
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.08);
  
  /* ================================
     TRANSITION TOKENS
     ================================ */
  
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* ================================
     LAYOUT TOKENS
     ================================ */
  
  --container-max: 1280px;
  --container-padding-mobile: 24px;
  --container-padding-tablet: 40px;
  --container-padding-desktop: 80px;
}
```

---

## 10. Do's and Don'ts

### General Design

#### Do's ✅
- Use generous whitespace to let content breathe
- Maintain sharp corners on cards and containers
- Use the lime accent sparingly for maximum impact
- Keep layouts clean and uncluttered
- Ensure strong typographic hierarchy
- Use Fragment Mono for CTAs and technical labels

#### Don'ts ❌
- Don't round corners on cards (use `border-radius: 0`)
- Don't use gradients (stick to flat colors)
- Don't use drop shadows on cards (use subtle borders instead)
- Don't overcrowd sections with too many elements
- Don't use colors outside the defined palette
- Don't mix too many font weights

### Color Usage

#### Do's ✅
- Use cream backgrounds as the default
- Reserve lime for accents and interactive elements
- Use olive dark for primary text and headings
- Ensure sufficient contrast (WCAG AA minimum)

#### Don'ts ❌
- Don't use lime as a background for large areas
- Don't use pure black for body text (use olive dark)
- Don't create new color variations
- Don't use colored text on colored backgrounds without checking contrast

### Typography

#### Do's ✅
- Use Inter for most text content
- Use Fragment Mono for CTAs and labels
- Maintain consistent line heights
- Use italics sparingly for emphasis in headlines

#### Don'ts ❌
- Don't use more than 2 font families
- Don't use font weights outside the defined range
- Don't set body text smaller than 14px
- Don't stretch or condense type

### Components

#### Do's ✅
- Follow the defined component specifications
- Maintain consistent padding and spacing
- Use the pill shape for primary CTAs
- Keep button text concise and action-oriented

#### Don'ts ❌
- Don't create new button styles without approval
- Don't modify border radius values
- Don't change the established color pairings for buttons
- Don't use icons in buttons without consistent sizing

---

## Appendix: Quick Reference

### Color Swatches (Copy-Paste Ready)

```
Primary Olive:    #3D4D2C
Secondary Olive:  #454D36
Muted Olive:      #6B7D4A
Lime Accent:      #D4E157
Cream Background: #FAF9F6
White:            #FFFFFF
Border Gray:      #E0DDD5
Black:            #1A1A1A
```

### Font Import

```html
<!-- Google Fonts (if using Inter from Google) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

<!-- Fragment Mono (download and self-host, or use alternative) -->
<!-- Alternative: Use 'JetBrains Mono' or 'IBM Plex Mono' if Fragment Mono unavailable -->
```

---

*This document is maintained by the Antematter design team. For questions or clarification, contact the design lead.*
