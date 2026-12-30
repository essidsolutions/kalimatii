import unittest

from generate import MockBackend, deduplicate, validate_record


class ContentFactoryTests(unittest.TestCase):
    def test_mock_output_is_valid_draft_with_all_locales(self):
        record = MockBackend().generate("fictional-water")
        valid, errors = validate_record(record)
        self.assertTrue(valid, errors)
        self.assertEqual(record["reviewStatus"], "draft")

    def test_malformed_and_self_approval_are_rejected(self):
        valid, errors = validate_record({"id": "bad"})
        self.assertFalse(valid)
        self.assertIn("missing or extra locales", errors)

        record = MockBackend().generate("fictional-water")
        record["reviewStatus"] = "approved"
        valid, errors = validate_record(record)
        self.assertFalse(valid)
        self.assertIn("generator cannot self-approve", errors)

    def test_duplicate_deduplication_keeps_one(self):
        record = MockBackend().generate("fictional-water")
        records = deduplicate([record, record])
        self.assertEqual(len(records), 1)

    def test_unavailable_model_is_reported_by_cli_adapter(self):
        from generate import OllamaAdapter
        adapter = OllamaAdapter("http://127.0.0.1:1")
        with self.assertRaisesRegex(RuntimeError, "Local Ollama unavailable"):
            adapter.generate("fictional-water")


if __name__ == "__main__":
    unittest.main()
