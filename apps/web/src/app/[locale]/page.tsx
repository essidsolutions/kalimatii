import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";
import { HomeActions } from "./HomeActions";

export function generateStaticParams() {
  return localeRegistry.map((locale) => ({ locale: locale.id }));
}

export default async function LocalePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocaleId(locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Home" });

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 p-4 sm:p-6">
      <HomeActions
        locale={locale}
        home={t("home")}
        back={t("back")}
        communication={t("communication")}
        help={t("help")}
        stop={t("stop")}
      />
      <section className="rounded-2xl border-2 border-[#20364B] bg-white p-6">
        <h1 className="text-4xl font-bold text-[#20364B]">{t("title")}</h1>
        <p className="mt-3 text-2xl text-[#20364B]">{t("wordmark")}</p>
        <h2 className="mt-6 text-xl font-semibold text-[#20364B]">{t("childHeading")}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[ "Vocabulary", "Comprehension", "Sentence builder", "Communication board" ].map((tile) => (
            <div key={tile} className="min-h-24 rounded-xl border-2 border-[#20364B] p-4">
              <strong>{tile}</strong>
              <p className="mt-2 text-sm">{t("future")}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-6 text-xl font-semibold text-[#20364B]">{t("languageHeading")}</h2>
        <nav aria-label={t("languageHeading")} className="mt-3 grid gap-2 sm:grid-cols-2">
          {localeRegistry.map((entry) => (
            <Link
              key={entry.id}
              href={`/${entry.id}`}
              lang={entry.id}
              dir={entry.dir}
              className="rounded-lg border-2 border-[#20364B] px-4 py-3 text-[#20364B] hover:bg-[#FAFAF7]"
            >
              {t("switchTo")} {entry.label}
            </Link>
          ))}
        </nav>
        <details className="mt-6 rounded-lg border-2 border-[#20364B] p-4">
          <summary className="cursor-pointer font-semibold">{t("adultHeading")}</summary>
          <p className="mt-2">
            Educational information is draft and does not replace professional guidance.
          </p>
        </details>
      </section>
    </main>
  );
}
