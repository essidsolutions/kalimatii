import type { LocaleId } from "./locales";

export type DemoVocabulary = {
  id: string;
  symbol: string;
  variants: Record<LocaleId, string>;
};

export const demoVocabulary: DemoVocabulary[] = [
  {
    id: "water",
    symbol: "●",
    variants: { ar: "ماء", "pt-PT": "Água", en: "Water", fr: "Eau", es: "Agua", de: "Wasser" }
  },
  {
    id: "hello",
    symbol: "☀",
    variants: { ar: "مرحبًا", "pt-PT": "Olá", en: "Hello", fr: "Bonjour", es: "Hola", de: "Hallo" }
  },
  {
    id: "help",
    symbol: "?",
    variants: { ar: "مساعدة", "pt-PT": "Ajuda", en: "Help", fr: "Aide", es: "Ayuda", de: "Hilfe" }
  },
  {
    id: "stop",
    symbol: "■",
    variants: { ar: "توقف", "pt-PT": "Parar", en: "Stop", fr: "Arrêter", es: "Detener", de: "Stopp" }
  },
  {
    id: "yes",
    symbol: "✓",
    variants: { ar: "نعم", "pt-PT": "Sim", en: "Yes", fr: "Oui", es: "Sí", de: "Ja" }
  },
  {
    id: "no",
    symbol: "×",
    variants: { ar: "لا", "pt-PT": "Não", en: "No", fr: "Non", es: "No", de: "Nein" }
  }
];
