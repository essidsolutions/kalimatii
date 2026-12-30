import { aacMessages, isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_KALIMATII_DRAFTS === "true"
    ? localeRegistry.map((locale) => ({ locale: locale.id }))
    : [];
}

export default async function PrintPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale) || process.env.NEXT_PUBLIC_KALIMATII_DRAFTS !== "true") notFound();
  return (
    <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <p data-screen-only="true">Draft printable resources — not approved</p>
      {["Vocabulary", "Communication", "Routine"].map((section) => (
        <section key={section} className="print-page">
          <h1>{section}</h1>
          {aacMessages.map((message) => (
            <p key={message.id}>{message.symbol} {message.label[locale]}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
