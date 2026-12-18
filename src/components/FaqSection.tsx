import { useState } from 'react';
import { FAQS } from '../config/site';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#555555]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] text-black">
              Respuestas claras antes de empezar.
            </h2>
          </div>
        </Reveal>

        <div className="border-t border-[#E5E5E5]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="border-b border-[#E5E5E5]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-black group-hover:text-[#555555] transition-colors">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative w-8 h-8 shrink-0 rounded-full border border-[#DCDCDC] flex items-center justify-center group-hover:border-black transition-colors"
                    >
                      <span className="w-3 h-[1.5px] bg-black transition-transform duration-200" />
                      <span
                        className={`absolute w-[1.5px] h-3 bg-black transition-transform duration-200 ${
                          isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#555555] pr-10">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
