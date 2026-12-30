"use client";

import { useState } from "react";
import { moveRoutineStep, predefinedRoutineSteps, type LocaleId } from "@kalimatii/shared";

export function RoutineBoard({ locale }: { locale: LocaleId }) {
  const [ids, setIds] = useState<string[]>([]);
  function move(id: string, direction: -1 | 1) {
    setIds((current) => moveRoutineStep(current, id, direction));
  }
  return (
    <section lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-3xl font-bold">First — Then</h1>
      {ids.length === 0 ? <p className="mt-4">Empty routine</p> : null}
      <ol className="mt-4 grid gap-3">
        {ids.map((id) => {
          const step = predefinedRoutineSteps.find((item) => item.id === id)!;
          return (
            <li key={id} className="rounded-xl border-2 border-[#20364B] p-3">
              <strong>{step.symbol} {step.label[locale]}</strong>
              <div className="mt-2 flex gap-2">
                <button type="button" className="min-h-12 border-2 px-3" onClick={() => move(id, -1)}>Move up</button>
                <button type="button" className="min-h-12 border-2 px-3" onClick={() => move(id, 1)}>Move down</button>
                <button type="button" className="min-h-12 border-2 px-3" onClick={() => setIds((current) => current.filter((item) => item !== id))}>Remove</button>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {predefinedRoutineSteps.map((step) => (
          <button type="button" key={step.id} className="min-h-12 border-2 px-3" onClick={() => setIds((current) => [...current, step.id])}>
            Add {step.label[locale]}
          </button>
        ))}
        <button type="button" className="min-h-12 border-2 px-3" onClick={() => setIds([])}>Reset</button>
      </div>
    </section>
  );
}
