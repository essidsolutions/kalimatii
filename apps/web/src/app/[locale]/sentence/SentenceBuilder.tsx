"use client";

import { useState } from "react";
import { joinSentence, sentenceCards, type LocaleId } from "@kalimatii/shared";

export function SentenceBuilder({ locale }: { locale: LocaleId }) {
  const [words, setWords] = useState<string[]>([]);
  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-3xl font-bold text-[#20364B]">Sentence builder</h1>
      <p aria-live="polite" className="mt-4 min-h-16 rounded-xl border-2 border-[#20364B] p-4">
        {joinSentence(words, locale)}
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {sentenceCards.map((card) => (
          <button
            type="button"
            key={card.id}
            className="min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-3"
            onClick={() => setWords((current) => [...current, card.label[locale]])}
          >
            {card.label[locale]}
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" className="min-h-12 rounded-lg border-2 px-4 py-3" onClick={() => setWords((current) => current.slice(0, -1))}>
          Undo
        </button>
        <button type="button" className="min-h-12 rounded-lg border-2 px-4 py-3" onClick={() => setWords([])}>
          Clear
        </button>
      </div>
    </div>
  );
}
