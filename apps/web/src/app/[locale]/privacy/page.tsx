import { isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";
import { LocalHistoryControls } from "./LocalHistoryControls";

export function generateStaticParams() {
  return localeRegistry.map((locale) => ({ locale: locale.id }));
}

export default async function PrivacyPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale)) notFound();
  return (
    <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-3xl p-4">
      <h1 className="text-3xl font-bold">Local activity history</h1>
      <LocalHistoryControls />
    </main>
  );
}
