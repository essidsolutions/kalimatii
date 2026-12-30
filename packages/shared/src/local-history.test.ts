import { describe, expect, it } from "vitest";
import { createDefaultLocalHistory, migrateLocalHistory } from "./local-history";

describe("local activity history", () => {
  it("is default-off and contains no communication selections", () => {
    const history = createDefaultLocalHistory();
    expect(history.enabled).toBe(false);
    expect(history.savedRoutines).toEqual([]);
    expect("messages" in history).toBe(false);
  });

  it("migrates counts and ignores malformed values", () => {
    expect(migrateLocalHistory({
      enabled: true,
      schemaVersion: 0,
      activityCounts: { activities: 3, routines: 1 },
      savedRoutines: [{ id: "routine-1", stepIds: ["water"] }]
    }).activityCounts).toEqual({ activities: 3, routines: 1 });
    expect(migrateLocalHistory(null)).toEqual(createDefaultLocalHistory());
  });
});
