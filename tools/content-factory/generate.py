#!/usr/bin/env python3
import argparse
import json
import sys
import urllib.error
import urllib.request


LOCALES = ("ar", "pt-PT", "en", "fr", "es", "de")


class MockBackend:
    def generate(self, concept_id: str) -> dict:
        return {
            "id": concept_id,
            "version": 1,
            "reviewStatus": "draft",
            "rightsStatus": "pending",
            "references": ["fictional local fixture"],
            "asset": {
                "path": f"/fixtures/{concept_id}.svg",
                "attribution": "Original fictional fixture",
                "licenseStatus": "pending",
            },
            "variants": {
                "ar": {"text": "تجريبي", "altText": "صورة تجريبية"},
                "pt-PT": {"text": "Fictício", "altText": "Ilustração fictícia"},
                "en": {"text": "Fictional", "altText": "Fictional illustration"},
                "fr": {"text": "Fictif", "altText": "Illustration fictive"},
                "es": {"text": "Ficticio", "altText": "Ilustración ficticia"},
                "de": {"text": "Fiktiv", "altText": "Fiktive Illustration"},
            },
            "localeReviews": {
                locale: {
                    "language": "pending",
                    "specialist": "pending",
                    "reviewedVersion": 1,
                }
                for locale in LOCALES
            },
        }


class OllamaAdapter:
    def __init__(self, base_url: str = "http://127.0.0.1:11434"):
        self.base_url = base_url.rstrip("/")

    def generate(self, concept_id: str) -> dict:
        payload = json.dumps({
            "model": "llama3.2",
            "prompt": f"Return one fictional draft JSON record for concept {concept_id}.",
            "stream": False,
        }).encode("utf-8")
        request = urllib.request.Request(
            f"{self.base_url}/api/generate",
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=3) as response:
                result = json.loads(response.read().decode("utf-8"))
            return json.loads(result["response"])
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, KeyError) as error:
            raise RuntimeError("Local Ollama unavailable") from error


def validate_record(record: dict) -> tuple[bool, list[str]]:
    errors = []
    if not isinstance(record, dict):
        return False, ["record must be an object"]
    if not isinstance(record.get("id"), str) or not record["id"]:
        errors.append("missing id")
    if set(record.get("variants", {})) != set(LOCALES):
        errors.append("missing or extra locales")
    if record.get("reviewStatus") == "approved":
        errors.append("generator cannot self-approve")
    if record.get("reviewStatus") not in ("draft", "needs-review"):
        errors.append("record must remain draft or needs-review")
    if record.get("rightsStatus") == "cleared":
        errors.append("generator cannot clear rights")
    if not isinstance(record.get("localeReviews"), dict):
        errors.append("missing locale reviews")
    return not errors, errors


def deduplicate(records: list[dict]) -> list[dict]:
    unique = {}
    for record in records:
        concept_id = record.get("id")
        if isinstance(concept_id, str):
            unique.setdefault(concept_id, record)
    return list(unique.values())


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("concept_ids", nargs="+")
    parser.add_argument("--backend", choices=("mock", "ollama"), default="mock")
    args = parser.parse_args()

    backend = MockBackend() if args.backend == "mock" else OllamaAdapter()
    records = []
    errors = []
    for concept_id in args.concept_ids:
        try:
            record = backend.generate(concept_id)
        except RuntimeError as error:
            errors.append(str(error))
            continue
        valid, record_errors = validate_record(record)
        if not valid:
            errors.extend(record_errors)
            continue
        record["provenance"] = {
            "backend": args.backend,
            "source": "fictional local input",
            "humanReview": "queued",
        }
        records.append(record)

    print(json.dumps({
        "records": deduplicate(records),
        "errors": errors,
        "reviewQueue": ["human-review-required"],
        "productionWrite": False,
    }, ensure_ascii=False, indent=2))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
