# Sakshi Taxi Service - Design System

## Strong idea

**A Punjabi highway marker, not a generic cab template.** The visual language takes cues from Ludhiana roads: a golden mustard CTA, deep charcoal road ink, warm cream surfaces, and a route-line motif that feels local without using clichés or stock photography.

This is a light-primary, trust-led system with dark highway panels for contrast. The overall layout is editorial and practical: strong headlines, clear booking actions, compact information cards, and large tap targets.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--mustard` | `#E4A11B` | Primary CTA, route accents |
| `--saffron` | `#F3C969` | Hero detail, hover accents |
| `--road` | `#17212B` | Headers, dark panels |
| `--night` | `#0D1720` | Footer and high-contrast blocks |
| `--cream` | `#FFF8EA` | Warm highlight panels |
| `--warm` | `#F3F0E8` | Main warm ivory page and hero background |
| `--surface` | `#FBFAF6` | Cards and controls instead of pure white |
| `--field` | `#F5F2EB` | Input field surface |
| `--leaf` | `#3F6B4F` | Trust/status and secondary emphasis |
| `--ink` | `#182026` | Body and heading text |
| `--line` | `#DED7C7` | Dividers and input borders |

Do not use purple gradients, glass effects, or stock hero treatments.

## Typography

- Display: `Manrope`, 600-800, for H1-H3 and booking emphasis.
- Body: `Source Sans 3`, 400-600, for paragraphs, forms, and dense route data.
- Both fonts support Latin and degrade safely for Gurmukhi/Devanagari without a third web font family.
- H1: 44/48 desktop, 38/42 mobile.
- H2: 32/38 desktop, 28/34 mobile.
- Body: 16/25.

## Logo

The mark is a **road-loop `S`**: a continuous highway curve enclosed by a warm rounded square. The route becomes an original, memorable mark instead of generic car clip-art.

- Light-background logo: dark road mark, mustard route.
- Dark-background logo: cream wordmark, saffron route.
- Favicon: rounded dark square with a saffron route.

## Layout

- 12-column CSS grid; content max-width `1184px`.
- Section spacing: `64px` mobile, `96px` desktop.
- Cards: `16px` radius, 1px warm border, subtle shadow.
- Inputs: `12px` radius, 48px minimum height.
- Buttons: `12px` radius, 48-56px height, 150-220ms press/hover transitions.
- Hero: viewport-aware asymmetric layout with a top-aligned headline, route illustration and complete quick-booking card visible above the fold.

## Motion

- Entrance: 260ms fade + 12px translate.
- Hover: 180ms transform/opacity only.
- Accordion: 220ms opacity/transform; no animated height.
- Stat counts: only if visible and requested in a small client component.
- Respect `prefers-reduced-motion`.

## States

- Focus: 3px solid mustard outline with 2px offset.
- Errors: deep red text plus a light red surface; never color alone.
- Empty routes: clear state with reset/filter action.
- Loading: button text "Opening WhatsApp..." for a brief in-memory state only.
- Success: no database state; WhatsApp opening is the final action.

## Responsive

- 375px: 16px page gutters, compact first-screen booking card, compact header, bottom call/WhatsApp actions.
- 768px: 24px gutters, 2-column cards.
- 1024px: expanded nav and 3-column grids.
- 1440px: max-width 1184px, generous side margins.
- No horizontal overflow; tables move to stacked cards or controlled horizontal regions where necessary.
