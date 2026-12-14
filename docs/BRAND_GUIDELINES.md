# Renato Oliveira — Brand Guidelines

## Identity

**Visual direction:** Editorial Engineering

The identity pairs the clarity and restraint of editorial publishing with precise, understated technical references. It should feel personal, deliberate and professionally crafted. Layout, type and content hierarchy do the expressive work; interface decoration stays functional.

## Principles

- Give content a clear reading order and generous room to breathe.
- Use display typography for editorial emphasis and sans-serif typography for usable interfaces.
- Use monospaced type only where it clarifies technical labels or metadata.
- Prefer simple geometry, fine rules and restrained color accents.
- Keep interactions recognizable, keyboard accessible and visually explicit.
- Avoid generic portfolio patterns, excessive gradients, glass effects, unnecessary motion, oversized rounded cards and decoration without a purpose.

## Official palette

| Name | Value | Intended use |
| --- | --- | --- |
| Paper | `#F3F0E9` | Default page and raised-surface background; text on dark primary controls. |
| Ink | `#191D22` | Primary text and high-emphasis content. |
| Navy | `#24445B` | Primary actions, links, focus indicators and control outlines. |
| Copper | `#C47750` | Sparse editorial accent, such as a small rule or non-text marker. Avoid for small text on Paper. |
| Stone | `#D8D3C9` | Subtle separators and low-emphasis borders. Use a stronger border token for controls that need to be discernible. |
| Success | `#527A62` | Success status icon or indicator. Pair with Ink text on Paper. |
| Warning | `#B58A45` | Warning status icon or indicator. Pair with Ink text on Paper. |
| Error | `#B65B53` | Error status icon or indicator. Pair with Ink text on Paper. |

Paper is the default background, Ink the default text, and Navy the primary interactive color. Copper is intentionally rare. Functional status colors identify states; status meaning must also be conveyed in text or an icon shape, never color alone.

No additional brand hues are part of this palette. Derived interaction shades may be produced from the official colors with `color-mix()` and remain implementation details rather than new brand colors.

## Typography

- **Instrument Serif:** display headlines and editorial emphasis. Use regular weight; the family is intentionally not used for dense interface text.
- **Geist Sans:** paragraphs, navigation, controls and general interface content. Use regular weight for reading and medium or semibold for emphasis.
- **IBM Plex Mono:** technical labels, metadata and short technology references. Keep it to short, functional text.

The font files are self-hosted through Fontsource packages. System fallbacks are declared for resilience. Do not load these families from a third-party runtime stylesheet.

## Tone and composition

Use direct, considered language and clear alignment. Let headings, whitespace and purposeful rules create hierarchy. Technical references should support the content rather than turn the interface into a dashboard or code-themed decoration.

## Accessibility

- Keep body copy and control labels at or above 16 CSS px unless a smaller size is clearly nonessential metadata.
- Maintain WCAG 2.2 AA contrast for text (4.5:1 for normal text; 3:1 for large text) and meaningful non-text controls (3:1 against adjacent colors).
- Navy on Paper and Ink on Paper are suitable for normal text. Copper, Stone and the functional colors do not reliably meet normal-text contrast on Paper; use them as restrained non-text signals or pair status indicators with Ink text.
- Preserve visible keyboard focus. Never remove the browser outline without providing an equal or stronger tokenized replacement.
- Do not use color as the only means of communicating a state or action.
- Respect reduced-motion preferences if motion is introduced later; the foundation currently adds no motion effects.
