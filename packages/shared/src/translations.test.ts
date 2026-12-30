import { describe, expect, it } from "vitest";
import { localeRegistry } from "./locales";
import { getHomeMessages, getLocaleDirection, homeMessages } from "./translations";

describe("translation parity", () => {
  it("has every Home message for every locale", () => {
    for (const locale of localeRegistry) {
      expect(Object.keys(homeMessages[locale.id]).sort()).toEqual([
        "adultHeading",
        "back",
        "childHeading",
        "communication",
        "future",
        "help",
        "home",
        "languageHeading",
        "stop",
        "switchTo",
        "title",
        "wordmark"
      ]);
      expect(homeMessages[locale.id].title.length).toBeGreaterThan(0);
      expect(homeMessages[locale.id].wordmark.length).toBeGreaterThan(0);
    }
  });

  it("returns Arabic RTL and German LTR switch metadata", () => {
    expect(getLocaleDirection("ar")).toBe("rtl");
    expect(getLocaleDirection("de")).toBe("ltr");
    expect(getHomeMessages("de").languageHeading).toBe("Sprache wählen");
  });
});
