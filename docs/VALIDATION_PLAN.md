# Validation plan

## Automated checks

- Link targets resolve within the repository.
- Required MVP documents exist.
- Bilingual sample record includes Arabic, European Portuguese and draft status.
- Source contains no raw private usage exports or secrets.
- Core negative states do not redirect to payment or registration.

## Manual checks

- Read Arabic in RTL and European Portuguese in LTR.
- Test keyboard-only and screen-reader paths.
- Test at high zoom and with images unavailable.
- Test offline reload and core actions.
- Confirm child-facing draft labels and missing-license blocks.
- Conduct future family and therapist reviews with consent; W000 creates questions only.

## MVP traceability

| MVP requirement | Task | Test | W000 status |
|---|---|---|---|
| MVP-01 | W003, W004 | Bilingual navigation/content parity | Planned |
| MVP-02 | W002, W009 | Core board with no account/payment | Planned |
| MVP-03 | W015 | Offline reload/core action | Planned |
| MVP-04 | W014, W016 | Local-only storage/privacy negative check | Planned |
| MVP-05 | W004, W016 | Keyboard, focus and AT audit | Planned |
| MVP-06 | W005, W013 | Draft state blocks publication | Planned |
| MVP-07 | W012 | Printed board readability/legibility | Planned |

## Negative cases

- Offline + core communication: must not fail or require a service.
- Missing image: text action remains available.
- Missing review or license: content remains draft and unpublished.
- Storage denied: core communication remains usable.
- Network blocked: no essential communication action depends on it.

