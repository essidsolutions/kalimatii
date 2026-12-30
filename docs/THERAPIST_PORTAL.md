# Therapist portal design decision

## Decision

The public child app remains independent. A future adult/therapist portal is not part of core or MVP distribution. It requires separate consent and security review before any backend.

## Roles

- Adult/family: access only family-owned data and explicit assignments.
- Facilitator: may view consented family assignments and anonymized feedback.
- Administrator: role assignment and revocation only; no routine access by default.

## Threat model

- Cross-family access: deny by family and assignment ID.
- Revoked access: remove active grants immediately.
- Retention: default to no remote retention; require an explicit approved policy.
- Deletion: remove local mock state and deny further reads.
- Public app: communication remains usable anonymously and is never gated by portal availability.
- Consent: withdrawal invalidates feedback and assignment access.

## Unresolved decisions

- Authentication provider.
- Encryption and key custody.
- Audit retention.
- Consent record lifecycle.
- Independent privacy and security review.

No real backend, account or data export is implemented.
