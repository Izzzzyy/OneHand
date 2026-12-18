import { GitMerge, Globe, MessageSquare, Target } from 'lucide-react';
import { SOLUTIONS } from '../config/site';
import { StarFourPoint } from './BrandSvg';
import { Reveal } from './Reveal';

const SOLUTION_ICONS = [MessageSquare, Target, Globe, GitMerge] as const;

export function SolutionsImpact() {
  return (
    <section
      id="soluciones"
      className="dark-surface bg-black text-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/65">
                <StarFourPoint size={12} className="text-white" />
                <span>Soluciones aplicadas</span>
              </div>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Tu aliado en IA y automatización.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
              Implementamos sistemas reales que conectan atención, ventas y operación sin sumar complejidad a tu equipo.
            </p>
          </div>
        </Reveal>

        {/* Cuadrícula bento/damero en contraste estricto blanco y negro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {SOLUTIONS.map((item, idx) => {
            const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
            const isLight = item.surface === 'light';

            return (
              <Reveal key={item.id} delayMs={idx * 65}>
                <article
                  className={`h-full rounded-2xl border p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 ${
                    isLight
                      ? 'bg-white text-black border-white hover:bg-[#F5F5F5]'
                      : 'bg-[#0B0B0B] text-white border-[#262626] hover:bg-[#141414] hover:border-white/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-xs font-medium tracking-[0.14em] uppercase ${
                        isLight ? 'text-[#555555]' : 'text-white/60'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center ${
                        isLight
                          ? 'border-[#DCDCDC] bg-[#F5F5F5] text-black'
                          : 'border-[#2A2A2A] bg-black text-white'
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3
                      className={`text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug ${
                        isLight ? 'text-black' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${
                        isLight ? 'text-[#555555]' : 'text-white/70'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
