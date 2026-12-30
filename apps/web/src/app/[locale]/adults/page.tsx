import { isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_KALIMATII_DRAFTS === "true"
    ? localeRegistry.map((locale) => ({ locale: locale.id }))
    : [];
}

export default async function AdultsPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale) || process.env.NEXT_PUBLIC_KALIMATII_DRAFTS !== "true") notFound();
  return (
    <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-3xl p-4">
      <h1 className="text-3xl font-bold">Adult information — draft</h1>
      <section className="mt-4 rounded-xl border-2 p-4">
        <h2>Shared reading</h2>
        <p>Use pictures and text without requiring speech.</p>
      </section>
      <section className="mt-4 rounded-xl border-2 p-4">
        <h2>Preparing questions</h2>
        <p>Record routines and access needs; this is educational information, not clinical advice.</p>
      </section>
      <footer className="mt-4 text-sm">
        Author: Fictional project planning draft · Sources: repository documents · Review date: unreviewed · Status: draft
      </footer>
    </main>
  );
}
