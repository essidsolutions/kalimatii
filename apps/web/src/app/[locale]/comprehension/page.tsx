import { comprehensionPrompt, isLocaleId, localeRegistry } from "@kalimatii/shared";
import { notFound } from "next/navigation";
import { ComprehensionActivity } from "./ComprehensionActivity";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_KALIMATII_DRAFTS === "true"
    ? localeRegistry.map((locale) => ({ locale: locale.id }))
    : [];
}

export default async function ComprehensionPage({
  params
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocaleId(locale) || process.env.NEXT_PUBLIC_KALIMATII_DRAFTS !== "true") {
    notFound();
  }
  return (
    <main className="mx-auto max-w-3xl p-4">
      <ComprehensionActivity locale={locale} prompt={comprehensionPrompt[locale]} />
    </main>
  );
}
