---
name: FloatChat Core
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#bacac6'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#859490'
  outline-variant: '#3b4a47'
  surface-tint: '#30ddca'
  primary: '#9bffef'
  on-primary: '#003731'
  primary-container: '#42e8d4'
  on-primary-container: '#00655b'
  inverse-primary: '#006a60'
  secondary: '#b8c7e5'
  on-secondary: '#223148'
  secondary-container: '#384760'
  on-secondary-container: '#a6b6d3'
  tertiary: '#e7edff'
  on-tertiary: '#1f314d'
  tertiary-container: '#c0d2f5'
  on-tertiary-container: '#485a78'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#5afae6'
  primary-fixed-dim: '#30ddca'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005048'
  secondary-fixed: '#d5e3ff'
  secondary-fixed-dim: '#b8c7e5'
  on-secondary-fixed: '#0b1c32'
  on-secondary-fixed-variant: '#384760'
  tertiary-fixed: '#d6e3ff'
  tertiary-fixed-dim: '#b5c7ea'
  on-tertiary-fixed: '#071c36'
  on-tertiary-fixed-variant: '#364764'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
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
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding-desktop: 32px
  container-padding-mobile: 16px
  grid-gutter: 24px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is engineered for high-performance AI and scientific data visualization. The aesthetic is a fusion of **Glassmorphism** and **Technical Minimalism**, evoking the feel of a sophisticated laboratory instrument or a futuristic command center. 

The brand personality is authoritative yet ethereal—balancing the weight of scientific data with the fluidity of artificial intelligence. Visuals should prioritize clarity and "depth through transparency," using layered glass panels and luminous accents to guide the user's attention through complex information hierarchies.

## Colors
The palette is rooted in deep space navies to provide a high-contrast foundation for data visualization. 
- **Primary Teal (#42E8D4):** Used exclusively for interactive elements, data highlights, and "active" AI states. It should often be accompanied by a soft outer glow.
- **Surface Tiers:** Use `#06172D` for the base canvas and `#0B1F3A` for elevated glass panels.
- **Semantic Accents:** Use the Teal accent for "Success" or "Online" states. For errors, use a high-vibrancy coral to contrast against the cold blue base.

## Typography
This design system utilizes **Inter** for all primary UI tasks to ensure maximum legibility and a modern, neutral tone. For scientific data, coordinates, and AI-generated code blocks, **JetBrains Mono** is employed to provide a technical, "computational" feel.

- **Headlines:** Use tight tracking and semi-bold weights to maintain a strong presence against dark backgrounds.
- **Labels:** Small, all-caps monospace labels should be used for metadata and chart axis titles to reinforce the scientific aesthetic.

## Layout & Spacing
The layout follows a **Fluid-Fixed Hybrid** model. The sidebar remains at a fixed width (280px) while the main content area expands dynamically. 

A 12-column grid is used for dashboard layouts, with wide gutters (24px) to prevent data density from feeling overwhelming. Spacing is strictly mathematical, built on a 4px baseline grid. Use generous margins around glass panels to allow background blurs to feel distinct and airy.

## Elevation & Depth
Depth is created through a "Stacking Glass" logic rather than traditional black shadows.
- **Level 1 (Base):** Solid `#06172D`.
- **Level 2 (Panels):** `#0B1F3A` with 80% opacity and a 20px backdrop-blur. 
- **Level 3 (Popovers/Modals):** Same as Level 2 but with a 1px solid border of `#42E8D4` at 30% opacity.
- **Luminosity:** Elements "float" using a cyan-tinted drop shadow (e.g., `0px 8px 32px rgba(66, 232, 212, 0.15)`).

## Shapes
The shape language is primarily **Rounded (16px/1rem)** for main containers and cards to soften the technical nature of the content. 
- **Inputs & Buttons:** Use 8px (0.5rem) for a more precise, functional appearance.
- **Indicators:** Map markers and status pips should be circular (pill-shaped) to represent "focal points" within the UI.

## Components
- **Glass Sidebars:** Use a vertical blur panel with a 1px right-border (`border_cyan_subtle`). Active states should show a vertical 2px glowing line on the left edge.
- **AI Chat Interface:** Messages appear as glass bubbles. The AI's responses have a very subtle cyan gradient background (bottom-to-top, 5% opacity).
- **Glowing Map Markers:** A central 8px teal dot surrounded by two concentric rings of decreasing opacity (40% and 10%) to simulate a "pulse."
- **Scientific Charts:** Lines should be thin (1.5px) and utilize the primary teal. Areas under the curve should use a vertical gradient fading to transparent.
- **Action Buttons:** Primary buttons are solid teal with black text for maximum contrast. Secondary buttons use the "Ghost" style with a cyan border and no fill.
- **Input Fields:** Dark navy background with a 1px teal border that glows (box-shadow) upon focus.