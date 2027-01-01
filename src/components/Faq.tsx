"use client";

import { useState } from "react";
import { faqs } from "@/lib/faqs";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          FAQ
        </p>
        <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
          Cash sale questions
        </h2>
        <div className="mt-8 divide-y divide-line rounded-3xl border border-line">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="font-semibold text-navy">{item.question}</span>
                  <span className="text-xl text-trust">{open ? "–" : "+"}</span>
                </button>
                {open ? (
                  <p className="px-5 pb-5 text-sm leading-6 text-slate">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
