import type { LocaleId } from "./locales";

export type StoryScene = { id: string; text: Record<LocaleId, string> };

export const storyScenes: StoryScene[] = [
  { id: "space", text: {
    ar: "يريد نونو وقتًا هادئًا.",
    "pt-PT": "O Nuno quer um momento tranquilo.",
    en: "Nuno wants a quiet moment.",
    fr: "Nuno veut un moment calme.",
    es: "Nuno quiere un momento tranquilo.",
    de: "Nuno möchte einen ruhigen Moment."
  } },
  { id: "join", text: {
    ar: "يمكن لنو نو أن ينضم.",
    "pt-PT": "O Nuno pode juntar-se.",
    en: "Nuno can join.",
    fr: "Nuno peut participer.",
    es: "Nuno puede participar.",
    de: "Nuno kann mitmachen."
  } }
];

export const storyChoices = ["unsure", "other", "space", "join", "help"] as const;
