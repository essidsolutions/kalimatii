import { isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";
import { AacBoard } from "./AacBoard";

export function generateStaticParams() {
  return localeRegistry.map((locale) => ({ locale: locale.id }));
}

export default async function CommunicationPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale)) notFound();
  return (
    <main className="mx-auto max-w-4xl p-4">
      <AacBoard locale={locale} />
    </main>
  );
}
