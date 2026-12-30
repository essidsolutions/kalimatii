"use client";

import { useState } from "react";
import { aacMessages, type LocaleId } from "@kalimatii/shared";

export function AacBoard({ locale }: { locale: LocaleId }) {
  const [output, setOutput] = useState("");
  const [phrase, setPhrase] = useState<string[]>([]);

  function choose(message: string) {
    setOutput(message);
  }

  return (
    <section lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <p aria-live="assertive" className="min-h-16 rounded-xl border-2 border-[#20364B] p-4 text-2xl">
        {output || phrase.join(" ")}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {aacMessages.map((message) => (
          <button
            type="button"
            key={message.id}
            onClick={() => choose(message.label[locale])}
            onDoubleClick={() => setPhrase((current) => [...current, message.label[locale]])}
            className="min-h-24 rounded-xl border-2 border-[#20364B] p-3 text-xl"
            aria-label={`${message.label[locale]} — add to phrase on double activation`}
          >
            <span aria-hidden="true" className="text-3xl">{message.symbol}</span>
            <span className="block">{message.label[locale]}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" className="min-h-12 rounded-lg border-2 px-4 py-3" onClick={() => setPhrase([])}>Clear</button>
        <button type="button" className="min-h-12 rounded-lg border-2 px-4 py-3" onClick={() => setOutput(phrase.join(" "))}>Repeat</button>
      </div>
    </section>
  );
}
