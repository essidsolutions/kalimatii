import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { homeMessages, isLocaleId } from "@kalimatii/shared";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  if (!locale || !isLocaleId(locale)) {
    notFound();
  }

  return {
    locale,
    messages: {
      Home: homeMessages[locale]
    }
  };
});
