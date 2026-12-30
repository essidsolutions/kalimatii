import type { LocaleId } from "./locales";

export type ComprehensionChoice = {
  id: "water" | "hello" | "help";
  symbol: "●" | "☀" | "?";
  label: Record<LocaleId, string>;
};

export const comprehensionPrompt: Record<LocaleId, string> = {
  ar: "اختر الماء",
  "pt-PT": "Escolhe a água",
  en: "Choose water",
  fr: "Choisis l’eau",
  es: "Elige el agua",
  de: "Wähle Wasser"
};

export const comprehensionChoices: ComprehensionChoice[] = [
  { id: "water", symbol: "●", label: { ar: "ماء", "pt-PT": "Água", en: "Water", fr: "Eau", es: "Agua", de: "Wasser" } },
  { id: "hello", symbol: "☀", label: { ar: "مرحبًا", "pt-PT": "Olá", en: "Hello", fr: "Bonjour", es: "Hola", de: "Hallo" } },
  { id: "help", symbol: "?", label: { ar: "مساعدة", "pt-PT": "Ajuda", en: "Help", fr: "Aide", es: "Ayuda", de: "Hilfe" } }
];

export function evaluateComprehensionChoice(choiceId: string): "correct" | "retry" {
  return choiceId === "water" ? "correct" : "retry";
}
