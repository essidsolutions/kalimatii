import { isLocaleId, localeRegistry, storyChoices, storyScenes } from "@kalimatii/shared";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_KALIMATII_DRAFTS === "true"
    ? localeRegistry.map((locale) => ({ locale: locale.id }))
    : [];
}

export default async function StoriesPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale) || process.env.NEXT_PUBLIC_KALIMATII_DRAFTS !== "true") notFound();
  return (
    <main className="mx-auto max-w-3xl p-4">
      <p>Fictional draft story — text fallback only</p>
      {storyScenes.map((scene, index) => (
        <section key={scene.id} className="mt-4 rounded-xl border-2 border-[#20364B] p-4">
          <span>Scene {index + 1}</span>
          <p className="mt-2 text-xl" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{scene.text[locale]}</p>
        </section>
      ))}
      <nav aria-label="Story choices" className="mt-4 flex flex-wrap gap-2">
        {storyChoices.map((choice) => (
          <a key={choice} href={`/${locale}/communication`} className="min-h-12 rounded-lg border-2 px-4 py-3">
            {choice}
          </a>
        ))}
      </nav>
    </main>
  );
}
