"use client";

import Link from "next/link";

export function HomeActions({
  locale,
  home,
  back,
  communication,
  help,
  stop
}: {
  locale: string;
  home: string;
  back: string;
  communication: string;
  help: string;
  stop: string;
}) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label={communication}>
      <Link
        href={`/${locale}`}
        className="min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-3 font-semibold"
      >
        {home}
      </Link>
      <button
        type="button"
        onClick={() => history.back()}
        className="min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-3 font-semibold"
      >
        {back}
      </button>
      <Link
        href={`/${locale}/communication`}
        className="min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-3 font-semibold"
      >
        {communication}
      </Link>
      <details className="min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-2">
        <summary className="cursor-pointer py-2 font-semibold">{help}</summary>
        <div className="mt-2 flex gap-2">
          <span role="status" className="rounded border px-3 py-2">{help}</span>
          <span role="status" className="rounded border px-3 py-2">{stop}</span>
        </div>
      </details>
    </nav>
  );
}
