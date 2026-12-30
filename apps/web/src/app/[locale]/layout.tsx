import type { ReactNode } from "react";
import { LocaleAttributes } from "../LocaleAttributes";
import { localeRegistry, isLocaleId } from "@kalimatii/shared";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return localeRegistry.map((locale) => ({ locale: locale.id }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocaleId(locale)) {
    notFound();
  }
  const registryEntry = localeRegistry.find((entry) => entry.id === locale)!;

  return (
    <>
      <LocaleAttributes locale={locale} dir={registryEntry.dir} />
      <div lang={locale} dir={registryEntry.dir}>
        {children}
      </div>
    </>
  );
}
