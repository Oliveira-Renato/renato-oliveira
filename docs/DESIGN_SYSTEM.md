# Renato Oliveira — Design System

This is the minimal UI foundation for the **Editorial Engineering** direction. CSS custom properties in `assets/css/tokens.css` are the source of truth. Tailwind theme variables point to those tokens; component styles consume the same semantic properties.

## Color tokens

| Semantic token | Source | Usage |
| --- | --- | --- |
| `--surface-page` | Paper | Default document and page background. |
| `--surface-raised` | Paper | Raised surfaces; elevation is not implied. |
| `--surface-hover` | Paper mixed with Stone | Quiet surface hover fill. |
| `--content-primary` | Ink | Default readable text. |
| `--action-primary` | Navy | Primary buttons, links and control outlines. |
| `--action-on-primary` | Paper | Text/icons on primary controls. |
| `--action-primary-hover` | Navy mixed with Ink | Slightly darker primary hover state. |
| `--accent-editorial` | Copper | Sparse non-text editorial accents. |
| `--border-subtle` | Stone | Decorative separators and low-emphasis card borders. |
| `--border-control` / `--focus-ring` | Navy | Discernible control border and keyboard focus. |
| `--status-success`, `--status-warning`, `--status-error` | Functional palette | Status marks paired with a text label or shape. |

Tailwind aliases such as `bg-page`, `text-content`, `bg-action` and `text-on-action` resolve to these CSS variables. Palette aliases (`text-ink`, `bg-paper`, etc.) are available for deliberate exceptions. Avoid raw color literals in component files.

## Typography

| Role | Token | Size / line height | Family and weight |
| --- | --- | --- | --- |
| Display | `--type-display` | `clamp(3.5rem, 8vw, 6rem)` / 1 | Instrument Serif 400 |
| H1 | `--type-h1` | `clamp(2.75rem, 5vw, 4.5rem)` / 1.12 | Instrument Serif 400 |
| H2 | `--type-h2` | `clamp(2.25rem, 4vw, 3.25rem)` / 1.12 | Instrument Serif 400 |
| H3 | `--type-h3` | `clamp(1.75rem, 3vw, 2.25rem)` / 1.12 | Instrument Serif 400 |
| Body large | `--type-body-large` | 1.25rem / 1.6 | Geist Sans 400–600 |
| Body | `--type-body` | 1rem / 1.6 | Geist Sans 400; use 500–700 for emphasis |
| Small | `--type-small` | 0.875rem / 1.6 | Geist Sans 400–600 |
| Caption | `--type-caption` | 0.75rem / 1.4 | Geist Sans 400–600; nonessential metadata only |
| Technical label | `--type-label` | 0.6875rem / 1.4 | IBM Plex Mono 400–500; short nonessential metadata only |

Use the fluid display sizes for editorial headings; do not use smaller caption sizes for essential information. Tailwind text aliases (`text-display`, `text-h1`, `text-body`, etc.) use the same tokens.

## Spacing

Use the compact 4 px base scale: `--space-1` 4 px, `--space-2` 8 px, `--space-3` 12 px, `--space-4` 16 px, `--space-6` 24 px, `--space-8` 32 px, `--space-12` 48 px, `--space-16` 64 px and `--space-24` 96 px. Corresponding Tailwind utilities (`p-4`, `gap-6`, `mt-12`, etc.) map to the same values. Prefer the smaller steps for controls and the larger steps for separation between content groups.

## Shape, borders and shadows

- Radius tokens: 2 px (`--shape-radius-sm`), 4 px (`--shape-radius-md`) and 8 px (`--shape-radius-lg`). Use the small radius for foundational controls and cards; avoid pill shapes and excessive rounding.
- Standard border: 1 px. Strong and focus borders: 2 px.
- Subtle borders use Stone. Interactive boundaries use Navy where contrast is needed.
- Default elevation is none. `--elevation-subtle` is available only when slight separation clarifies layering; do not add shadows decoratively.

## Containers and responsive behavior

- Reading measure: `--size-container-reading` = 46 rem.
- Wide container: `--size-container-wide` = 76 rem.
- Horizontal page gutter: `--page-gutter` = `clamp(1rem, 4vw, 2rem)`.
- Breakpoints match the existing Tailwind CSS 4 conventions: `sm` 40 rem, `md` 48 rem, `lg` 64 rem and `xl` 80 rem.
- Let content reflow naturally; use the container and gutter tokens instead of page-specific fixed widths.

## Foundational components

### BaseButton

Native `<button>` with `variant` (`primary`, `secondary` or `text`, default `primary`), `type` (`button`, `submit` or `reset`, default `button`), `disabled` (default `false`) and a default slot. The native disabled attribute controls interaction. Primary uses Navy/Paper; secondary uses Paper/Navy with a clear outline; text uses Navy on the page surface without a border.

### BaseLink

Nuxt `<NuxtLink>` with required `to: string`, optional `external: boolean` (default `false`) and a default slot. Links remain underlined so they are recognizable without color. No new-tab behavior is imposed.

### BaseCard

Semantic `<article>` with a default slot and no variants. It uses Paper, a subtle Stone border and a small radius, with no default shadow.

### BaseContainer

Centered `<div>` with a default slot and no variants. It uses the wide container and responsive page gutter tokens.

## Forms

Forms use native controls with `.form-label` and `.form-control` classes. Associate every control with an explicit label, preserve the 44 px minimum control height, use a Navy boundary and visible tokenized focus ring, and provide text-based error/help messaging. Disabled controls use native disabled semantics and a distinct Paper/Stone surface treatment.

## Interaction states

- **Hover:** modest color or underline change; no motion is required.
- **Focus-visible:** 2 px Navy outline with a 4 px offset; never rely on color change alone.
- **Active:** native pressed behavior; buttons shift by 1 px for brief tactile feedback.
- **Disabled:** native `disabled` on buttons, reduced emphasis and a not-allowed cursor. Links have no disabled state; render unavailable navigation as non-link text instead.
- Avoid animation unless it communicates a meaningful state. If added, honor `prefers-reduced-motion`.

## Accessibility and contrast

- Target WCAG 2.2 AA: normal text at least 4.5:1, large text at least 3:1, and meaningful non-text controls/focus boundaries at least 3:1 against adjacent colors.
- Ink/Paper contrast is approximately 14.9:1; Navy/Paper is approximately 9.0:1. Copper/Paper is approximately 3.0:1, Stone/Paper 1.3:1, Success/Paper 4.3:1, Warning/Paper 2.8:1 and Error/Paper 4.0:1. Do not use these latter combinations for normal text. Pair status hues with Ink text and a non-color cue.
- Keep essential text at 16 px or larger, provide visible keyboard focus, preserve semantic native elements and do not communicate state by color alone.
