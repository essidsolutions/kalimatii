"use client";

import { useState } from "react";
import { comprehensionChoices, evaluateComprehensionChoice } from "@kalimatii/shared";

export function ComprehensionActivity({ locale, prompt }: { locale: "ar" | "pt-PT" | "en" | "fr" | "es" | "de"; prompt: string }) {
  const [feedback, setFeedback] = useState("");
  const [complete, setComplete] = useState(false);

  function choose(choiceId: string) {
    if (evaluateComprehensionChoice(choiceId) === "correct") {
      setFeedback("Correct — you can continue.");
      setComplete(true);
    } else {
      setFeedback("Try again; skip is always available.");
    }
  }

  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-3xl font-bold text-[#20364B]">{prompt}</h1>
      {complete ? <p role="status" className="mt-4">Complete</p> : null}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {comprehensionChoices.map((choice) => (
          <button
            type="button"
            key={choice.id}
            onClick={() => choose(choice.id)}
            className="min-h-24 rounded-xl border-2 border-[#20364B] p-4"
          >
            <span aria-hidden="true" className="text-3xl">{choice.symbol}</span>
            <span className="ms-3">{choice.label[locale]}</span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-4">{feedback}</p>
      <button type="button" onClick={() => setComplete(true)} className="mt-4 min-h-12 rounded-lg border-2 border-[#20364B] px-4 py-3">
        Skip
      </button>
    </div>
  );
}
