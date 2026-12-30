import { describe, expect, it } from "vitest";
import { joinSentence, sentenceCards } from "./sentence";

describe("sentence builder", () => {
  it("preserves repeated words and chosen order", () => {
    expect(joinSentence(["quero", "água", "água"], "pt-PT")).toBe("quero água água");
  });

  it("supports Arabic and German characters", () => {
    expect(joinSentence(["أريد", "ماء"], "ar")).toBe("أريد ماء");
    expect(joinSentence(["ich möchte", "Wasser"], "de")).toBe("ich möchte Wasser");
  });

  it("covers every card in all locales", () => {
    for (const card of sentenceCards) {
      expect(card.label.ar.length).toBeGreaterThan(0);
      expect(card.label["pt-PT"].length).toBeGreaterThan(0);
      expect(card.label.en.length).toBeGreaterThan(0);
      expect(card.label.fr.length).toBeGreaterThan(0);
      expect(card.label.es.length).toBeGreaterThan(0);
      expect(card.label.de.length).toBeGreaterThan(0);
    }
  });
});
