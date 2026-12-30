import type { LocaleId } from "./locales";

export type RoutineStep = { id: string; symbol: string; label: Record<LocaleId, string> };

export const predefinedRoutineSteps: RoutineStep[] = [
  { id: "water", symbol: "●", label: { ar: "ماء", "pt-PT": "Água", en: "Water", fr: "Eau", es: "Agua", de: "Wasser" } },
  { id: "break", symbol: "Ⅱ", label: { ar: "استراحة", "pt-PT": "Pausa", en: "Break", fr: "Pause", es: "Descanso", de: "Pause" } },
  { id: "help", symbol: "?", label: { ar: "مساعدة", "pt-PT": "Ajuda", en: "Help", fr: "Aide", es: "Ayuda", de: "Hilfe" } }
];

export function moveRoutineStep(ids: string[], id: string, direction: -1 | 1): string[] {
  const index = ids.indexOf(id);
  if (index < 0) return ids;
  const target = index + direction;
  if (target < 0 || target >= ids.length) return ids;
  const copy = [...ids];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}
