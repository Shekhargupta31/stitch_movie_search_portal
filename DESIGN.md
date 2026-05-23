---
name: Cinematic Noir
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e9bcb6'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#af8782'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690003'
  primary-container: '#e50914'
  on-primary-container: '#fff7f6'
  inverse-primary: '#c0000c'
  secondary: '#c1c6d7'
  on-secondary: '#2a303d'
  secondary-container: '#434957'
  on-secondary-container: '#b3b8c9'
  tertiary: '#47d6ff'
  on-tertiary: '#003543'
  tertiary-container: '#007d99'
  on-tertiary-container: '#f2fbff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#dde2f3'
  secondary-fixed-dim: '#c1c6d7'
  on-secondary-fixed: '#161c28'
  on-secondary-fixed-variant: '#414754'
  tertiary-fixed: '#b6ebff'
  tertiary-fixed-dim: '#47d6ff'
  on-tertiary-fixed: '#001f28'
  on-tertiary-fixed-variant: '#004e60'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin-desktop: 64px
  container-margin-mobile: 20px
  gutter: 24px
  section-gap: 80px
---

## Brand & Style
The design system is engineered to evoke the immersive, focused atmosphere of a darkened cinema. It targets film enthusiasts and casual viewers alike, prioritizing visual storytelling through high-impact imagery and a sophisticated, "lights-out" interface. 

The aesthetic sits at the intersection of **Glassmorphism** and **Modern Corporate**, utilizing deep layers and translucent surfaces to create a sense of physical depth without clutter. The emotional goal is to make the user feel like the "curator" of their own private screening room—professional, sleek, and premium.

## Colors
This design system utilizes a high-contrast dark palette to maximize the vibrance of movie key art.

- **Primary (Action Red):** Reserved for critical actions, play buttons, and live indicators. It commands immediate attention against the dark backdrop.
- **Secondary (Slate):** Used for structural elements, secondary buttons, and inactive states to provide subtle contrast against the background.
- **Tertiary (Electric Blue):** An accent for highlights, interactive focus states, or specific metadata like "New Release" badges.
- **Neutral (Deep Charcoal/Black):** The foundation of the UI. Backgrounds use a pure black (#0F0F0F) to allow OLED screens to blend the hardware with the software, while containers use slightly lighter charcoal values to establish hierarchy.

## Typography
The typography strategy employs a "Dual-Tone" approach. **Sora** is used for movie titles and major headlines; its geometric, wide stance provides the "Grotesque" impact required for a cinematic feel. **Inter** is used for all functional UI elements, metadata, and descriptions to ensure maximum legibility and a systematic, technical feel.

Large display styles use tighter letter spacing and aggressive weights to mimic movie posters. Labels are often set in uppercase with slight tracking to differentiate them from narrative body text.

## Layout & Spacing
The layout follows a **Fluid Grid** model with generous horizontal margins to give content "room to breathe," mirroring the wide-screen format of cinema.

- **Desktop:** 12-column grid with a 1440px max-width. 64px outer margins.
- **Tablet:** 8-column grid. 40px outer margins.
- **Mobile:** 4-column grid. 20px outer margins.

Spacing follows an 8px geometric scale. Vertical rhythm is intentionally loose between sections (80px+) to prevent the dark interface from feeling cramped, while internal component spacing is tight and efficient.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering** rather than traditional drop shadows.

- **Base Layer:** Pure black (#0F0F0F) for the main canvas.
- **Surface Layer:** Deep charcoal (#1A1A1A) for cards and containers.
- **Floating Layer:** Semi-transparent blurs (Backdrop Filter: blur(20px)) used for navigation bars and movie detail overlays.
- **Illumination:** Subtle top-down inner borders (1px, 10% white) are used on cards to simulate a "rim light" effect, giving elements a tactile, physical presence in a dark environment.

## Shapes
The design system uses a **Rounded** language to soften the aggressive high-contrast colors. Standard components like cards and buttons use a 0.5rem (8px) radius. Larger containers or "Poster Cards" may use `rounded-lg` (16px) to emphasize their role as primary visual objects. Search inputs and small tags are often fully pill-shaped to contrast against the rectangular nature of movie posters.

## Components
- **Poster Cards:** The primary component. Features a subtle 1px border and a glassmorphism overlay at the bottom for the title. On hover, the card should scale slightly (1.05x) with an increased rim-light intensity.
- **Action Buttons:** Primary buttons are solid Action Red (#E50914) with white text. Secondary buttons are ghost-style with a Slate border or semi-transparent gray fill.
- **Search Input:** A sleek, elongated bar with a dark translucent background. It uses a glassmorphic blur and a thin Electric Blue focus ring.
- **Chips/Badges:** Small, high-contrast labels for genres or ratings (e.g., "IMDb 8.5"). These use the Electric Blue accent or a 20% white fill.
- **Blurred Backdrops:** When a movie is selected, the entire background should transition to a heavily blurred version of the movie's key art to create an immersive environmental effect.
- **Skeleton Loaders:** Shimmering dark-to-light charcoal gradients to maintain the "lights-out" feel during data fetching.