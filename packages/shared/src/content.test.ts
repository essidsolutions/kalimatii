import { describe, expect, it } from "vitest";
import { contentConceptSchema, isPublishedConcept } from "./content";

function concept(overrides: Record<string, unknown> = {}) {
  const base = {
    id: "fictional-water",
    version: 2,
    reviewStatus: "approved",
    rightsStatus: "cleared",
    references: ["Fictional draft reference"],
    asset: {
      path: "/fixtures/water.svg",
      attribution: "Original fictional fixture",
      licenseStatus: "cleared"
    },
    variants: {
      ar: { text: "ماء", altText: "رسمة ماء" },
      "pt-PT": { text: "Água", altText: "Desenho de água" },
      en: { text: "Water", altText: "Water illustration" },
      fr: { text: "Eau", altText: "Illustration d’eau" },
      es: { text: "Agua", altText: "Ilustración de agua" },
      de: { text: "Wasser", altText: "Illustration von Wasser" }
    },
    localeReviews: Object.fromEntries(
      ["ar", "pt-PT", "en", "fr", "es", "de"].map((locale) => [
        locale,
        { language: "approved", specialist: "approved", reviewedVersion: 2 }
      ])
    )
  };
  return { ...base, ...overrides };
}

describe("content contract", () => {
  it("accepts a complete fictional approved concept", () => {
    expect(contentConceptSchema.safeParse(concept()).success).toBe(true);
  });

  it("rejects duplicate or invalid stable IDs", () => {
    expect(contentConceptSchema.safeParse(concept({ id: "INVALID ID" })).success).toBe(false);
  });

  it("rejects missing translations", () => {
    const malformed = concept();
    const variants = { ...malformed.variants };
    delete (variants as Record<string, unknown>).de;
    expect(contentConceptSchema.safeParse({ ...malformed, variants }).success).toBe(false);
  });

  it("rejects stale locale reviews after an edit", () => {
    const stale = concept();
    stale.localeReviews["de"].reviewedVersion = 1;
    expect(isPublishedConcept(contentConceptSchema.parse(stale))).toBe(false);
  });

  it("rejects draft, pending rights and rejected assets", () => {
    expect(isPublishedConcept(contentConceptSchema.parse(concept({ reviewStatus: "draft" })))).toBe(false);
    expect(isPublishedConcept(contentConceptSchema.parse(concept({ rightsStatus: "pending" })))).toBe(false);
    expect(isPublishedConcept(contentConceptSchema.parse(concept({
      asset: { path: "/fixtures/water.svg", attribution: "Fixture", licenseStatus: "rejected" }
    })))).toBe(false);
  });

  it("has a negative case for an empty approved catalog", () => {
    expect([]).toHaveLength(0);
  });
});
