# Content model

## Draft bilingual record

```json
{
  "id": "need-water",
  "draft": true,
  "category": "needs",
  "license": "pending",
  "review": {
    "language": "pending",
    "specialist": "pending",
    "licensing": "pending"
  },
  "media": {
    "icon": "draft-water.svg",
    "license": "pending"
  },
  "labels": [
    {
      "language": "ar",
      "direction": "rtl",
      "text": "ماء"
    },
    {
      "language": "pt-PT",
      "direction": "ltr",
      "text": "agua"
    }
  ]
}
```

The Arabic and Portuguese values above are placeholders requiring independent language review. The Portuguese value uses the repository's target dialect and must be checked for accents and local usage.

## Required fields

- Stable `id`
- `draft` state
- Category
- Language labels with direction
- License state
- Review state
- Accessible alternative text or fallback text

## Presentation rule

Text is essential. A record must remain usable when its icon is missing. Child-facing output must not imply that a draft is approved.

