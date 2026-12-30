#!/usr/bin/env python3


class MockPortal:
    def __init__(self):
        self.grants = {}
        self.assignments = {}
        self.feedback = {}

    def grant(self, facilitator_id: str, family_id: str) -> None:
        self.grants[(facilitator_id, family_id)] = True

    def revoke(self, facilitator_id: str, family_id: str) -> None:
        self.grants[(facilitator_id, family_id)] = False

    def assign(self, facilitator_id: str, family_id: str, assignment: dict) -> bool:
        if not self.grants.get((facilitator_id, family_id), False):
            return False
        assignment_id = assignment["id"]
        self.assignments[(family_id, assignment_id)] = assignment
        return True

    def read(self, facilitator_id: str, family_id: str, assignment_id: str):
        if not self.grants.get((facilitator_id, family_id), False):
            return None
        return self.assignments.get((family_id, assignment_id))

    def submit_feedback(self, family_id: str, assignment_id: str, text: str) -> bool:
        if (family_id, assignment_id) not in self.assignments:
            return False
        self.feedback[(family_id, assignment_id)] = text
        return True

    def delete_family(self, family_id: str) -> None:
        for key in [key for key in self.assignments if key[0] == family_id]:
            del self.assignments[key]
        for key in [key for key in self.feedback if key[0] == family_id]:
            del self.feedback[key]

