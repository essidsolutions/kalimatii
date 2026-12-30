import { describe, expect, it } from "vitest";
import { isLocaleId, localeRegistry } from "./locales";

describe("locale registry", () => {
  it("contains the six required locales", () => {
    expect(localeRegistry.map((locale) => locale.id)).toEqual([
      "ar",
      "pt-PT",
      "en",
      "fr",
      "es",
      "de"
    ]);
  });

  it("only accepts locales in the registry", () => {
    expect(isLocaleId("de")).toBe(true);
    expect(isLocaleId("xx")).toBe(false);
  });
});
