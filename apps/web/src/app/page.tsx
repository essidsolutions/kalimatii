import Link from "next/link";
import { localeRegistry } from "@kalimatii/shared";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 p-6">
      <section className="rounded-2xl border-2 border-[#20364B] bg-white p-6">
        <h1 className="text-4xl font-bold text-[#20364B]">Kalimatii</h1>
        <p lang="ar" dir="rtl" className="mt-3 text-2xl text-[#20364B]">
          كلمة صغيرة، عالم كبير
        </p>
        <h2 className="mt-6 text-xl font-semibold text-[#20364B]">Choose language</h2>
        <nav aria-label="Languages" className="mt-3 grid gap-2 sm:grid-cols-2">
          {localeRegistry.map((locale) => (
            <Link
              key={locale.id}
              href={`/${locale.id}`}
              lang={locale.id}
              dir={locale.dir}
              className="rounded-lg border-2 border-[#20364B] px-4 py-3 text-[#20364B] hover:bg-[#FAFAF7]"
            >
              {locale.label}
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
