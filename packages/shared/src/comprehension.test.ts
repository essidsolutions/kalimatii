import { describe, expect, it } from "vitest";
import { comprehensionChoices, comprehensionPrompt, evaluateComprehensionChoice } from "./comprehension";
import { localeRegistry } from "./locales";

describe("picture-choice comprehension", () => {
  it("uses distinct choices and a localized prompt in all locales", () => {
    expect(new Set(comprehensionChoices.map((choice) => choice.id)).size).toBe(3);
    for (const locale of localeRegistry) {
      expect(comprehensionPrompt[locale.id].length).toBeGreaterThan(0);
      for (const choice of comprehensionChoices) {
        expect(choice.label[locale.id].length).toBeGreaterThan(0);
      }
    }
  });

  it("supports correct, retry and invalid distractor behavior", () => {
    expect(evaluateComprehensionChoice("water")).toBe("correct");
    expect(evaluateComprehensionChoice("hello")).toBe("retry");
    expect(evaluateComprehensionChoice("missing")).toBe("retry");
  });
});
