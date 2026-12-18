import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';
import {
  InstagramIcon,
  LinkedinIcon,
  RobotSmileIcon,
  StarFourPoint,
  XSocialIcon,
} from './BrandSvg';
import { Reveal } from './Reveal';

export function SocialGridSection() {
  return (
    <section className="bg-[#F5F5F5]/65 py-20 sm:py-24 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna de contexto editorial */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#555555]">
              Identidad digital
            </p>
            <h2 className="mt-2.5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-[-0.03em] leading-[1.1] text-black">
              Simple, directo y en blanco y negro.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed">
              Compartimos flujos reales, ideas de automatización y diseño web sin ruido en{' '}
              <span className="text-black font-medium">
                {SITE_CONFIG.social.instagram.handle}
              </span>
              . En <span className="one-hand-label text-black text-sm">One Hand</span>{' '}
              creemos que la tecnología debe sentirse clara desde el primer clic.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-black hover:border-black transition-colors"
              >
                <InstagramIcon size={15} />
                <span>{SITE_CONFIG.social.instagram.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-[#555555]" />
              </a>

              <a
                href={SITE_CONFIG.social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-black hover:border-black transition-colors"
              >
                <LinkedinIcon size={15} />
                <span>{SITE_CONFIG.social.linkedin.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-[#555555]" />
              </a>

              <a
                href={SITE_CONFIG.social.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-black hover:border-black transition-colors"
              >
                <XSocialIcon size={15} />
                <span>{SITE_CONFIG.social.x.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-[#555555]" />
              </a>
            </div>
          </Reveal>

          {/* Cuadrícula en damero blanco y negro */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div
              className="grid grid-cols-3 rounded-2xl overflow-hidden border border-[#DCDCDC] shadow-[0_16px_40px_-24px_rgba(0,0,0,0.22)]"
              aria-label="Mosaico visual de identidad Oh! One Hand"
            >
              {/* 1 - Negro */}
              <div className="aspect-square bg-black text-white flex items-center justify-center p-3 text-center">
                <span className="text-sm sm:text-lg font-bold tracking-tight">
                  Automatiza.
                </span>
              </div>

              {/* 2 - Blanco */}
              <div className="aspect-square bg-white text-black flex items-center justify-center p-4">
                <BrandLogo variant="dark" size="sm" className="w-16 sm:w-24" />
              </div>

              {/* 3 - Negro */}
              <div className="aspect-square bg-black text-white flex items-center justify-center p-4">
                <StarFourPoint size={36} className="text-white sm:w-11 sm:h-11" />
              </div>

              {/* 4 - Blanco */}
              <div className="aspect-square bg-white text-black flex items-center justify-center p-3 text-center">
                <span className="text-sm sm:text-lg font-bold tracking-tight">
                  Escala.
                </span>
              </div>

              {/* 5 - Negro */}
              <div className="aspect-square bg-black text-white flex items-center justify-center p-4">
                <RobotSmileIcon
                  size={48}
                  variant="on-dark"
                  className="sm:w-16 sm:h-16"
                />
              </div>

              {/* 6 - Blanco */}
              <div className="aspect-square bg-white text-black flex items-center justify-center p-3 text-center">
                <span className="text-sm sm:text-lg font-bold tracking-tight">
                  Crece.
                </span>
              </div>

              {/* 7 - Negro */}
              <div className="aspect-square bg-black text-white flex items-center justify-center p-3 text-center">
                <span className="text-xs sm:text-base font-semibold tracking-tight">
                  IA + Flujos
                </span>
              </div>

              {/* 8 - Blanco */}
              <div className="aspect-square bg-white text-black flex items-center justify-center p-4">
                <TrendingUp
                  size={34}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-black sm:w-10 sm:h-10"
                />
              </div>

              {/* 9 - Negro */}
              <div className="aspect-square bg-black text-white flex items-center justify-center p-4">
                <BrandLogo variant="light" size="sm" className="scale-90 sm:scale-100" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
