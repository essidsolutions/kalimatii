import { describe, expect, it } from "vitest";
import { aacMessages } from "./aac";

describe("stable AAC board", () => {
  it("contains the required immediate-message set", () => {
    expect(aacMessages.map((message) => message.id).sort()).toEqual([
      "break", "help", "no", "pain", "preferences", "stop", "water", "yes"
    ]);
  });

  it("does not require audio or a remote source", () => {
    for (const message of aacMessages) {
      expect(Object.values(message.label).every((label) => label.length > 0)).toBe(true);
      expect("audio" in message).toBe(false);
    }
  });
});
