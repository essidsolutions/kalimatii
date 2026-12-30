import { demoVocabulary, isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_KALIMATII_DRAFTS === "true"
    ? localeRegistry.map((locale) => ({ locale: locale.id }))
    : [];
}

export default async function VocabularyPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocaleId(locale)) {
    notFound();
  }
  if (process.env.NEXT_PUBLIC_KALIMATII_DRAFTS !== "true") {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-4">
      <p role="status" className="mb-4 rounded border-2 border-[#A33A38] p-3">
        Fictional draft vocabulary — not for publication
      </p>
      <h1 className="text-3xl font-bold text-[#20364B]">Vocabulary</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {demoVocabulary.map((concept) => (
          <button
            key={concept.id}
            type="button"
            className="min-h-24 rounded-xl border-2 border-[#20364B] p-4 text-start"
            lang={locale}
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <span aria-hidden="true" className="text-3xl">{concept.symbol}</span>
            <span className="ms-3 text-xl">{concept.variants[locale]}</span>
            <span className="mt-2 block text-sm">Audio unavailable — text fallback</span>
          </button>
        ))}
      </div>
    </main>
  );
}
