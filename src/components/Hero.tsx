import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';
import { HeroCircuitOverlay, StarFourPoint } from './BrandSvg';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: copy y CTAs */}
          <div className="lg:col-span-6 text-left">
            <h1 className="text-[clamp(2.45rem,5.4vw,4.25rem)] font-extrabold tracking-[-0.035em] leading-[1.05] text-black">
              Automatiza.
              <br />
              Escala. Crece.
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-xl text-[#555555] font-normal leading-relaxed max-w-md">
              {SITE_CONFIG.brand.subtitle}
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-black text-white text-sm sm:text-base font-medium px-7 py-3.5 hover:bg-[#141414] transition-colors"
              >
                <span>Agendar demo</span>
                <StarFourPoint size={15} className="text-white" />
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-full border border-black bg-white text-black text-sm sm:text-base font-medium px-7 py-3.5 hover:bg-[#F5F5F5] transition-colors"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Columna derecha: tarjeta flotante oscura con nodos SVG */}
          <div className="lg:col-span-6">
            <div className="dark-surface relative w-full aspect-[1.52/1] min-h-[240px] rounded-2xl bg-black border border-[#222222] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.32)] overflow-hidden flex items-center justify-center p-8">
              <HeroCircuitOverlay className="absolute inset-0 w-full h-full pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center">
                <BrandLogo variant="light" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
