# Design system

## Principles

- Calm, high-contrast and readable.
- Large touch targets and predictable spacing.
- Respect both RTL Arabic and LTR European Portuguese.
- Pictures support text; text never depends on image recognition.
- Essential communication is visually dominant over optional practice.

## Content layout

- Reuse fixed semantic regions for header, main content and actions.
- Keep Arabic RTL and European Portuguese LTR in corresponding language modes.
- Do not reverse navigation, labels or reading order merely to create visual symmetry.
- Preserve minimum control sizes and visible keyboard focus.
- Show draft and review status directly in child-facing content previews.

## Motion and feedback

- Prefer reduced or no decorative motion.
- Feedback is immediate, textual and not sound-dependent.
- Never use flashing, attention-grabbing or punitive patterns.

## Design tokens

| Token | Value | Use |
|---|---|---|
| `--color-navy` | `#20364B` | Primary text, headings, dark surfaces |
| `--color-teal` | `#2CB5A0` | Primary control fill or accent |
| `--color-cream` | `#FAFAF7` | Page, card and printable surfaces |
| `--color-yellow` | `#F2C94C` | Restrained highlight or status accent |
| `--color-error` | `#A33A38` | Error text, border and icon |
| `--color-white` | `#FFFFFF` | Text on navy where useful |

Spacing: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`. Corners are restrained (`8px` cards, `12px` controls). Minimum primary-control target: `48px` high.

## States

- **Default:** cream surface, navy text, teal optional accent.
- **Hover:** preserve semantic text; deepen the navy or add a navy border without changing meaning.
- **Focus:** `3px solid navy` outline with `2px` cream gap. Never rely on color alone.
- **Active:** 1px inset navy border and unchanged text.
- **Disabled:** text remains readable; use a dashed border and explicit unavailable text. Do not reduce contrast below normal-text requirements solely for disabled styling.
- **Error:** navy text or error red on cream; include a text explanation and do not use red alone.
- **Reduced motion:** set `animation: none`, `transition: none` and do not animate essential feedback.

## Contrast

Computed sRGB WCAG ratios:

| Pair | Ratio | Normal text |
|---|---:|---|
| Navy `#20364B` on cream `#FAFAF7` | 11.88:1 | Pass |
| Teal `#2CB5A0` with navy text | 4.86:1 | Pass |
| Navy on white `#FFFFFF` | 12.42:1 | Pass |
| Navy on yellow `#F2C94C` | 7.83:1 | Pass |
| Error `#A33A38` on cream | 6.24:1 | Pass |
| Error on white | 6.52:1 | Pass |

Teal with cream and cream with teal are not used for text pairs. Yellow is an accent/highlight, not a base text color.

## Typography

The preview uses a local system font stack and loads no third-party font. OS-provided font licenses and any later bundled webfont licenses are unverified here. A production font choice requires a source and license check before distribution.

Arabic is rendered with RTL direction and European Portuguese with LTR direction. Actual shaping requires browser or device review; SVG text may also differ by font.

*** Add File: /Users/mcessid/Projects/kalimatii/docs/ACCESSIBILITY.md
# Accessibility

## Baseline

- Semantic HTML and native controls.
- Meaningful names for buttons, boards and images.
- Visible focus and logical keyboard order.
- Screen-reader announcement without relying on animation or sound.
- WCAG contrast and text resizing are measured, not assumed.
- Reduced-motion support.
- Color is never the sole carrier of meaning.

## Arabic and Portuguese

- Set `dir="rtl"` and Arabic language metadata where Arabic is primary.
- Set `dir="ltr"` and European Portuguese metadata where Portuguese is primary.
- Keep text and control mirroring consistent with the active language.
- Verify long text, mixed-language names and printed layouts.

## Negative cases

- A missing label must not leave an icon-only control.
- An unavailable image must not remove the text action.
- Offline use must not depend on a remote font or icon.
- Optional practice must not trap keyboard or screen-reader users.
- High zoom and text resizing must not clip core communication controls.

