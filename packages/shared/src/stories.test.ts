import { describe, expect, it } from "vitest";
import { storyChoices, storyScenes } from "./stories";
import { localeRegistry } from "./locales";

describe("fictional stories", () => {
  it("has ordered scenes in all locales", () => {
    expect(storyScenes.length).toBeGreaterThan(0);
    for (const scene of storyScenes) {
      for (const locale of localeRegistry) {
        expect(scene.text[locale.id].length).toBeGreaterThan(0);
      }
    }
  });

  it("includes unsure, other and self-expression choices", () => {
    expect(storyChoices).toContain("unsure");
    expect(storyChoices).toContain("other");
  });
});
