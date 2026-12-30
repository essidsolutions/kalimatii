import type { LocaleId } from "./locales";

export type SentenceCard = {
  id: string;
  label: Record<LocaleId, string>;
};

export const sentenceCards: SentenceCard[] = [
  { id: "water", label: { ar: "ماء", "pt-PT": "água", en: "water", fr: "eau", es: "agua", de: "Wasser" } },
  { id: "want", label: { ar: "أريد", "pt-PT": "quero", en: "I want", fr: "je veux", es: "quiero", de: "ich möchte" } },
  { id: "please", label: { ar: "من فضلك", "pt-PT": "por favor", en: "please", fr: "s’il vous plaît", es: "por favor", de: "bitte" } }
];

export function joinSentence(words: string[], locale: LocaleId): string {
  if (words.length === 0) return "";
  return locale === "ar" ? words.join(" ") : words.join(" ");
}
