import type { LocaleId } from "./locales";

export type HomeMessages = {
  title: string;
  wordmark: string;
  languageHeading: string;
  switchTo: string;
  childHeading: string;
  adultHeading: string;
  home: string;
  back: string;
  communication: string;
  help: string;
  stop: string;
  future: string;
};

export const homeMessages: Record<LocaleId, HomeMessages> = {
  ar: {
    title: "كلماتي",
    wordmark: "كلمة صغيرة، عالم كبير",
    languageHeading: "اختر اللغة",
    switchTo: "التبديل إلى",
    childHeading: "اختيارات الطفل",
    adultHeading: "معلومات للكبار",
    home: "الرئيسية",
    back: "رجوع",
    communication: "التواصل",
    help: "مساعدة",
    stop: "توقف",
    future: "قريبًا"
  },
  "pt-PT": {
    title: "Kalimatii",
    wordmark: "Uma pequena palavra, um grande mundo",
    languageHeading: "Escolher idioma",
    switchTo: "Mudar para",
    childHeading: "Escolhas da criança",
    adultHeading: "Informação para adultos",
    home: "Início",
    back: "Voltar",
    communication: "Comunicação",
    help: "Ajuda",
    stop: "Parar",
    future: "Em breve"
  },
  en: {
    title: "Kalimatii",
    wordmark: "A small word, a big world",
    languageHeading: "Choose language",
    switchTo: "Switch to",
    childHeading: "Child choices",
    adultHeading: "Adult information",
    home: "Home",
    back: "Back",
    communication: "Communication",
    help: "Help",
    stop: "Stop",
    future: "Coming soon"
  },
  fr: {
    title: "Kalimatii",
    wordmark: "Un petit mot, un grand monde",
    languageHeading: "Choisir la langue",
    switchTo: "Passer à",
    childHeading: "Choix de l’enfant",
    adultHeading: "Informations pour adultes",
    home: "Accueil",
    back: "Retour",
    communication: "Communication",
    help: "Aide",
    stop: "Arrêter",
    future: "Bientôt"
  },
  es: {
    title: "Kalimatii",
    wordmark: "Una palabra pequeña, un gran mundo",
    languageHeading: "Elegir idioma",
    switchTo: "Cambiar a",
    childHeading: "Opciones del niño",
    adultHeading: "Información para adultos",
    home: "Inicio",
    back: "Atrás",
    communication: "Comunicación",
    help: "Ayuda",
    stop: "Detener",
    future: "Próximamente"
  },
  de: {
    title: "Kalimatii",
    wordmark: "Ein kleines Wort, eine große Welt",
    languageHeading: "Sprache wählen",
    switchTo: "Wechseln zu",
    childHeading: "Auswahl für Kinder",
    adultHeading: "Informationen für Erwachsene",
    home: "Start",
    back: "Zurück",
    communication: "Kommunikation",
    help: "Hilfe",
    stop: "Stopp",
    future: "Demnächst"
  }
};

export function getHomeMessages(locale: LocaleId): HomeMessages {
  return homeMessages[locale];
}

export function getLocaleDirection(locale: LocaleId): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
