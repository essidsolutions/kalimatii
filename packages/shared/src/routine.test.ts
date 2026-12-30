import { describe, expect, it } from "vitest";
import { moveRoutineStep, predefinedRoutineSteps } from "./routine";

describe("visual routines", () => {
  it("reorders without mutating and respects boundaries", () => {
    const original = ["water", "break", "help"];
    expect(moveRoutineStep(original, "break", -1)).toEqual(["break", "water", "help"]);
    expect(moveRoutineStep(original, "water", -1)).toEqual(original);
    expect(original).toEqual(["water", "break", "help"]);
  });

  it("has predefined fictional steps", () => {
    expect(predefinedRoutineSteps.length).toBeGreaterThan(0);
  });
});
