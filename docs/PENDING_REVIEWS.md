# Pending human and external reviews

## W001 visual identity

- **Arabic shaping and language accuracy:** pending independent Arabic review. Automated browser rendering confirmed that the preview exposes RTL Arabic text, but does not establish linguistic accuracy or approval.
- **European Portuguese accuracy:** pending independent European Portuguese review. Automated browser rendering confirmed LTR Portuguese content, but does not establish dialect or linguistic approval.
- **Font licensing:** pending review of fonts used in production. The standalone preview uses only OS system-font stacks and no bundled or remote font.
- **Accessibility:** browser screenshots were checked at 360px and 768px; independent keyboard, assistive-technology and human accessibility review remains pending.
- **Specialist suitability:** no family or therapist review has occurred; no specialist approval is claimed.

## Follow-up

Use the local preview at `design/preview.html` for the visual review. Do not mark a content or font item as approved until evidence is independently recorded.

## W002 native platform evidence

- **iOS build:** passed on the iPhone 17 simulator. Expo prebuild/CocoaPods and a Debug build succeeded; the app launched and rendered all six locale labels. Metro was stopped after capture.
- **Android SDK:** unavailable in the current environment (`adb` and `emulator` not on PATH).
- **Android build:** pending until a local Android SDK/emulator or declared equivalent is available.
- **Native launch:** not established until the platform build and simulator/device launch are independently observed.

## W003 language review

- Independent Arabic, Portuguese, English, French, Spanish and German language review remains pending.
- Native switch behavior passed shared RTL/LTR metadata tests and an iOS build/screenshot; human screen-reader and direction review remains pending.

## W004 navigation review

- Web 320px/768px, keyboard focus, 200% text scaling and reduced-motion checks pass automated Playwright coverage.
- iOS W004 build and native home/navigation launch succeeded in the iPhone 17 simulator.
- Independent assistive-technology and large-text review remains pending.

## W005 content governance

- Rights, language and specialist review evidence is not available for the fictional fixture.
- The approved manifest is intentionally empty; no concept is published or claimed approved.
- Independent license and attribution review remains pending before W006 demo concepts enter production.

## W017 pilot

- No real participants or child data were used.
- Real consent, withdrawal, facilitator and anonymized issue procedures require human review before use.
- Arabic, Portuguese, English, French, Spanish and German pilot reviewers remain pending.

## W019 content factory

- Ollama model availability is optional and was not assumed.
- Generated records remain drafts and require human language, specialist and licensing review.

## W020 therapist portal

- Security and privacy design decisions remain unresolved.
- Authentication, encryption, consent retention and cross-family isolation require independent review before a real backend.
- No account or remote persistence exists in the local prototype.
