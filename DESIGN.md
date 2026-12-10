# Design System — Editorial Studio Archive + Subtle Tactile Controls

## Visual Philosophy
Monochrome Cool-Slate editorial aesthetic built around the studio portrait hero (`/images/hero-portrait-thuril.jpg`), pairing crisp hairline grids, strong typography, and generous whitespace with subtle tactile (micro-neumorphic) controls reserved strictly for interactive UI pills and buttons.

- **No Gradients:** Solid colors only.
- **No Puffy Card Shadows:** Content sections use flat editorial lists, hairline dividers (`1px solid rgba(17, 21, 24, 0.12)`), and crisp flat surfaces (`#e4e7ed`) instead of pillowy drop shadows.
- **Tactile Controls Only:** Subtle inset/raised micro-shadows are applied only to small interactive controls (`.neu-inset` navbar track & language switch, `.neu-btn`, `.neu-btn-dark`).

## Color Palette
- **Base Canvas:** `#dce0e7` (matches hero studio portrait backdrop)
- **Editorial Surface:** `#e4e7ed`
- **Primary Ink / Dark Band:** `#111518`
- **Secondary Slate:** `#4c5663`
- **Muted Metadata:** `#6b7585`
- **Hairline Border:** `rgba(17, 21, 24, 0.12)`

## Typography
- **Headings:** `Onest` (`500`, `600`, `700`, `800`)
- **Body & UI:** `Instrument Sans` (`400`–`700`)

## Layout Principles
- Full-width responsive container (`w-full px-6 sm:px-10 lg:px-14`) without narrow `max-w-*` page wrappers.
- Editorial horizontal index rows (`01`, `02`, `03`) for portfolio projects rather than generic 3-column thumbnail card grids.
- Click-triggered sliding indicators on desktop navbar and `ID | EN` toggle (never hover-triggered).
