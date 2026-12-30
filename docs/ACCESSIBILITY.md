# Accessibility

## Baseline

- Use semantic HTML and native controls.
- Give buttons, boards and images meaningful accessible names.
- Preserve visible keyboard focus and logical reading order.
- Announce feedback without relying on animation or sound.
- Test contrast and text resizing rather than assume they pass.
- Support reduced motion and never use flashing patterns.
- Never use color as the only carrier of meaning.

## Arabic and Portuguese

- Set `dir="rtl"` and Arabic language metadata when Arabic is primary.
- Set `dir="ltr"` and European Portuguese language metadata when Portuguese is primary.
- Keep control placement consistent with the active reading direction.
- Verify mixed-language text, long labels and printed layouts.

## Negative cases

- A missing label must not leave an icon-only control.
- An unavailable image must not remove the text action.
- Offline use must not depend on a remote font or icon.
- Optional practice must not trap keyboard or screen-reader users.
- High zoom and text resizing must not clip core communication controls.
