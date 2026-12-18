import { PROCESS_STEPS } from '../config/site';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section id="proceso" className="bg-white py-20 sm:py-28 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl mb-14 sm:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#555555]">
              Proceso
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] text-black">
              Cómo trabajamos
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Línea conectora horizontal en escritorio */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-[#E5E5E5]"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pl-6 md:pl-0 border-l md:border-l-0 border-[#E5E5E5]">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 80}>
                <div className="relative md:pt-0">
                  {/* Indicador numérico sobre la línea */}
                  <div className="flex items-center gap-3 md:block">
                    <span
                      aria-hidden="true"
                      className="md:hidden absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-black border-2 border-white ring-1 ring-[#E5E5E5]"
                    />
                    <div className="inline-flex items-center justify-center bg-white pr-4">
                      <span className="inline-flex items-center justify-center h-12 px-4 rounded-full border border-black bg-white text-sm font-bold tracking-[0.06em] text-black">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-7">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-black">
                      <span className="text-[#555555] font-medium mr-2">
                        {step.number} ·
                      </span>
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#555555]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
