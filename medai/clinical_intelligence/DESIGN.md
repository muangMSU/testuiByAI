---
name: Clinical Intelligence
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf3'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d5e3fc'
  on-surface: '#0d1c2e'
  on-surface-variant: '#42474f'
  inverse-surface: '#233144'
  inverse-on-surface: '#eaf1ff'
  outline: '#727780'
  outline-variant: '#c2c7d1'
  surface-tint: '#2d6197'
  primary: '#00355f'
  on-primary: '#ffffff'
  primary-container: '#0f4c81'
  on-primary-container: '#8ebdf9'
  inverse-primary: '#a0c9ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#2c3539'
  on-tertiary: '#ffffff'
  tertiary-container: '#424b50'
  on-tertiary-container: '#b2bbc1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a0c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#07497d'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#dbe4ea'
  tertiary-fixed-dim: '#bfc8ce'
  on-tertiary-fixed: '#141d21'
  on-tertiary-fixed-variant: '#3f484d'
  background: '#f8f9ff'
  on-background: '#0d1c2e'
  surface-variant: '#d5e3fc'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: auto
  max-width: 1280px
---

## Brand & Style
The brand personality of the design system is rooted in **Clinical Intelligence**: a fusion of medical authority and cutting-edge computational precision. It is designed to evoke feelings of safety, clarity, and immediate relief. The target audience includes patients seeking reliable information and healthcare providers requiring efficient data visualization.

The design style follows a **Modern Corporate** aesthetic with a heavy emphasis on **Minimalism**. It prioritizes high-legibility layouts, expansive whitespace to reduce cognitive load (essential in healthcare contexts), and a systematic approach to information density. The UI avoids unnecessary ornamentation, ensuring that the AI-driven insights remain the focal point.

## Colors
The palette is centered on "Clinical Blue" to establish institutional trust and "Healing Green" for positive reinforcement and health-related actions.

- **Primary (Clinical Blue):** Used for navigation, primary buttons, and authoritative headers. It represents stability and medical expertise.
- **Secondary (Medical Green):** Used for "healthy" states, success confirmations, and wellness-tracking features.
- **Tertiary (Oxygen Blue):** A very light tint used for large background sections and surface differentiation to keep the UI feeling airy and clean.
- **Neutral (Slate):** Used for typography and iconography to maintain a softer, more sophisticated look than pure black.
- **Semantic Note:** Red is strictly reserved for high-priority clinical alerts or critical errors. All other warnings should utilize the amber-toned warning color to prevent unnecessary patient anxiety.

## Typography
The design system utilizes a dual-font strategy to balance character with utility. **Manrope** is used for headlines to provide a modern, slightly warmer geometric feel that avoids looking too "industrial." **Inter** is the workhorse for all body text, labels, and data, chosen for its exceptional legibility in small sizes and technical contexts.

Vertical rhythm is strictly maintained with a 4px baseline grid. Body text uses a generous line height (1.5x) to ensure medical instructions are easy to read for users with diverse visual needs.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop, centered with a maximum width of 1280px. This ensures that content remains scannable and doesn't stretch excessively on ultrawide monitors, which is critical for maintaining the readability of medical charts and text.

- **Desktop:** 12-column grid with 24px gutters.
- **Tablet:** 8-column grid with 24px gutters and 32px side margins.
- **Mobile:** 4-column fluid grid with 16px side margins.

The spacing rhythm is built on an 8px base unit. Component-to-component spacing should default to `md` (24px), while internal component padding should utilize `sm` (12px) or `base` (8px) to keep elements feeling compact and precise.

## Elevation & Depth
This design system utilizes **Tonal Layers** combined with **Ambient Shadows** to define hierarchy.

1.  **Level 0 (Background):** The Tertiary Color (#F0F9FF), providing a soft, non-white canvas.
2.  **Level 1 (Cards/Surfaces):** Pure white backgrounds with a subtle 1px border (#E2E8F0) and no shadow. Used for secondary information.
3.  **Level 2 (Active/Interactive):** Pure white with a "Soft Medical Shadow" (Offset: 0, 4px; Blur: 12px; Color: Primary Blue at 8% opacity). Used for primary health cards and chat bubbles.
4.  **Level 3 (Modals/Overlays):** A more pronounced shadow (Offset: 0, 12px; Blur: 24px; Color: Primary Blue at 12% opacity) to pull the element significantly forward.

The use of blue-tinted shadows instead of neutral grays maintains the clinical brand cohesion even in the depth model.

## Shapes
The shape language is **Rounded**, utilizing a 0.5rem (8px) base radius. This softens the "clinical" edge of the platform, making the AI feel more approachable and less robotic.

- **Standard Buttons & Inputs:** 8px (base)
- **Health Cards & Containers:** 16px (rounded-lg)
- **Chat Bubbles & Progress Chips:** 24px (rounded-xl) or pill-shaped for high-frequency interaction points.

## Components
Consistent component styling is vital for the medical efficacy of the design system:

- **Health Cards:** Use a white surface with a Primary Blue top-accent border (4px). Include a "Last Updated" timestamp in `label-sm` at the bottom right.
- **Chat Bubbles:** Patient bubbles are Neutral Slate with white text; MedBot AI bubbles are Tertiary Blue with Primary Blue text. AI bubbles should always feature the brand icon as an avatar.
- **Product Carousels:** Use a standard horizontal scroll with "peek" visibility for the next item. Warning badges on products must be placed in the top-left corner using the `warning` color and `label-sm` bold text.
- **Progress Trackers:** Linear trackers with a 4px thickness. Use Secondary Green for completed segments and a pulsing Primary Blue for the active segment.
- **Input Fields:** Use a 1px Slate border that transitions to a 2px Primary Blue border on focus. Labels should always be persistent (not floating) to aid accessibility.
- **Action Buttons:** Primary buttons are solid Clinical Blue with white text. Secondary actions are outlined with a 1px Clinical Blue border. All buttons have a minimum height of 48px to ensure touch-friendly targets.