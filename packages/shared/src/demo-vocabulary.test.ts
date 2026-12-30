import { describe, expect, it } from "vitest";
import { demoVocabulary } from "./demo-vocabulary";
import { localeRegistry } from "./locales";

describe("fictional vocabulary", () => {
  it("provides six concepts in all six locales", () => {
    expect(demoVocabulary).toHaveLength(6);
    for (const concept of demoVocabulary) {
      for (const locale of localeRegistry) {
        expect(concept.variants[locale.id].length).toBeGreaterThan(0);
      }
    }
  });

  it("does not claim an audio recording", () => {
    expect(demoVocabulary.every((concept) => !("audio" in concept))).toBe(true);
  });
});
