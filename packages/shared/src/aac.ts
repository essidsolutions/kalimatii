import type { LocaleId } from "./locales";

export type AacMessage = {
  id: "yes" | "no" | "stop" | "help" | "pain" | "break" | "water" | "preferences";
  symbol: string;
  label: Record<LocaleId, string>;
};

export const aacMessages: AacMessage[] = [
  { id: "yes", symbol: "✓", label: { ar: "نعم", "pt-PT": "Sim", en: "Yes", fr: "Oui", es: "Sí", de: "Ja" } },
  { id: "no", symbol: "×", label: { ar: "لا", "pt-PT": "Não", en: "No", fr: "Non", es: "No", de: "Nein" } },
  { id: "stop", symbol: "■", label: { ar: "توقف", "pt-PT": "Parar", en: "Stop", fr: "Arrêter", es: "Detener", de: "Stopp" } },
  { id: "help", symbol: "?", label: { ar: "مساعدة", "pt-PT": "Ajuda", en: "Help", fr: "Aide", es: "Ayuda", de: "Hilfe" } },
  { id: "pain", symbol: "!", label: { ar: "ألم", "pt-PT": "Dor", en: "Pain", fr: "Douleur", es: "Dolor", de: "Schmerz" } },
  { id: "break", symbol: "Ⅱ", label: { ar: "استراحة", "pt-PT": "Pausa", en: "Break", fr: "Pause", es: "Descanso", de: "Pause" } },
  { id: "water", symbol: "●", label: { ar: "ماء", "pt-PT": "Água", en: "Water", fr: "Eau", es: "Agua", de: "Wasser" } },
  { id: "preferences", symbol: "◇", label: { ar: "أفضّل", "pt-PT": "Preferência", en: "Preference", fr: "Préférence", es: "Preferencia", de: "Präferenz" } }
];
