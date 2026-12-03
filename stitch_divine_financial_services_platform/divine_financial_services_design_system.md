---
name: "Divine Financial Services"
description: "An institutional corporate financial services design system built on deep navy, royal blue, crisp white surfaces, and warm gold accents."
---

## Overview

Divine Financial Services embodies institutional trust, clarity, and modern financial stewardship. Designed for individuals, entrepreneurs, MSMEs, and lending institutions seeking loan consultancy or ethical recovery solutions, the interface balances authoritative corporate structure with approachable, human-centered guidance.

The visual language is **Corporate / Modern**: generous white space, disciplined 12-column grid alignment, crisp typographic hierarchy, and restrained use of navy-to-royal-blue gradients and warm gold accents to signal prestige and key actions without visual clutter.

## Colors

The palette pairs authoritative **Navy Blue** and **Royal Blue** with pristine white surfaces and restrained **Warm Gold** accents. Navy anchors primary headers, trust banners, and primary actions; Royal Blue drives interactive links and secondary emphasis; Gold highlights key milestones, ratings, and select calls to action.

- **Primary (Navy Blue):** Conveys institutional stability and executive trust.
- **Secondary (Royal Blue):** Guides interactive navigation, active states, and loan category highlights.
- **Accent (Warm Gold):** Reserved for high-value indicators, star ratings, trust badges, and select gradient highlights.
- **Surfaces:** Clean off-white and pure white tiers separate sections without heavy borders.

```yaml
colors:
  navy: "#0B1F3A"
  royal-blue: "#1E40AF"
  gold: "#C8962E"
  gold-soft: "#FFEED7"
  on-gold-soft: "#412D00"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  light:
    primary: "#0B1F3A"
    on-primary: "#FFFFFF"
    primary-container: "#1F314D"
    on-primary-container: "#D6E3FF"
    secondary: "#1E40AF"
    on-secondary: "#FFFFFF"
    secondary-container: "#DDE1FF"
    on-secondary-container: "#001453"
    tertiary: "#7C5800"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEED7"
    on-tertiary-container: "#412D00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9FB"
    on-background: "#1B1B1E"
    surface: "#FBF9FB"
    surface-dim: "#DBD9DC"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F6"
    surface-container: "#EFEDF0"
    surface-container-high: "#E9E7EA"
    surface-container-highest: "#E4E2E5"
    on-surface: "#1B1B1E"
    surface-variant: "#E1E2EA"
    on-surface-variant: "#44474D"
    outline: "#75777E"
    outline-variant: "#C4C6CE"
    inverse-surface: "#0B1F3A"
    inverse-on-surface: "#F2F0F3"
  dark:
    primary: "#B5C7EA"
    on-primary: "#071C36"
    primary-container: "#0B1F3A"
    on-primary-container: "#D6E3FF"
    secondary: "#B8C4FF"
    on-secondary: "#002584"
    secondary-container: "#173BAB"
    on-secondary-container: "#DDE1FF"
    tertiary: "#F5BE53"
    on-tertiary: "#412D00"
    tertiary-container: "#2B1C00"
    on-tertiary-container: "#FFEED7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131315"
    on-background: "#E4E2E5"
    surface: "#131315"
    surface-dim: "#131315"
    surface-bright: "#39393B"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1B1B1E"
    surface-container: "#1F1F22"
    surface-container-high: "#292A2C"
    surface-container-highest: "#343537"
    on-surface: "#E4E2E5"
    surface-variant: "#44474D"
    on-surface-variant: "#C4C6CE"
    outline: "#8E9098"
    outline-variant: "#44474D"
    inverse-surface: "#E4E2E5"
    inverse-on-surface: "#1B1B1E"
```

## Typography

**Poppins** brings geometric authority and clarity to display headings and section titles, while **Lato** provides warm, highly legible humanist proportions for financial descriptions, form labels, and long-form trust copy. **Red Hat Mono** is used for tabular figures, reference IDs, and phone numbers.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-xl:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-xl-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The website uses a responsive **Max-Width Centered Container** (`1280px` max width) on desktop with a 12-column CSS Grid, collapsing cleanly to 2-column tablet grids (`768px`) and single-column mobile stacks (`390px`). A strict 4px/8px spacing rhythm separates component-level padding (`16px`–`24px`) from generous section-level breathing room (`64px`–`96px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface alternation** (pure white cards resting on soft off-white sections, contrasted with deep navy institutional bands) and **subtle hairline outlines** (`outline-variant`). Interactive cards lift gently on hover with a soft, navy-tinted ambient shadow rather than heavy drop shadows.

## Shapes

The system uses crisp, modern architectural radii: `8px` for buttons and form inputs, `12px` for service and testimonial cards, `16px` for featured panels and hero imagery, and pill (`9999px`) for trust chips and status badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is composed, deliberate, and reassuring. Interactive hover states and button feedback resolve within `150ms` using `ease-out`. Section reveals and accordion expansions decelerate smoothly over `300ms` without bounce or overshoot. Animations only target `transform`, `opacity`, and `color`, and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  accordion-toggle:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, transparent, respectful, and supportive. Loan recovery copy remains strictly ethical, compliant, and solution-oriented—never threatening or aggressive.
- **Capitalisation:** Title Case for navigation items, section headings, and primary CTA buttons; Sentence case for descriptions, form labels, and FAQ answers.
- **Action labels:** Clear verb-first phrases (`Apply for a Loan`, `Explore Our Services`, `Get Recovery Assistance`, `Submit Loan Inquiry`).
- **Numbers & Contacts:** Phone numbers and amounts use `tabular-nums` for clean alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
