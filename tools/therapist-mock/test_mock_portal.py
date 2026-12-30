import unittest

from mock_portal import MockPortal


class MockPortalTests(unittest.TestCase):
    def setUp(self):
        self.portal = MockPortal()
        self.portal.grant("facilitator-a", "family-a")
        self.assignment = {"id": "fictional-choice", "title": "Fictional choice"}

    def test_assignment_requires_family_grant(self):
        self.assertTrue(self.portal.assign("facilitator-a", "family-a", self.assignment))
        self.assertFalse(self.portal.assign("facilitator-a", "family-b", self.assignment))

    def test_revoked_access_is_denied(self):
        self.portal.assign("facilitator-a", "family-a", self.assignment)
        self.portal.revoke("facilitator-a", "family-a")
        self.assertIsNone(self.portal.read("facilitator-a", "family-a", "fictional-choice"))

    def test_cross_family_and_deletion_are_denied(self):
        self.portal.assign("facilitator-a", "family-a", self.assignment)
        self.assertFalse(self.portal.submit_feedback("family-b", "fictional-choice", "fictional"))
        self.portal.delete_family("family-a")
        self.assertIsNone(self.portal.read("facilitator-a", "family-a", "fictional-choice"))

    def test_anonymous_aac_remains_independent(self):
        self.assertTrue(("public" not in self.portal.grants))


if __name__ == "__main__":
    unittest.main()
