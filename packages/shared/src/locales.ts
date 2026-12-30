export const localeRegistry = [
  { id: "ar", label: "العربية", dir: "rtl" },
  { id: "pt-PT", label: "Português", dir: "ltr" },
  { id: "en", label: "English", dir: "ltr" },
  { id: "fr", label: "Français", dir: "ltr" },
  { id: "es", label: "Español", dir: "ltr" },
  { id: "de", label: "Deutsch", dir: "ltr" }
] as const;

export type LocaleId = (typeof localeRegistry)[number]["id"];

export function isLocaleId(value: string): value is LocaleId {
  return localeRegistry.some((locale) => locale.id === value);
}
