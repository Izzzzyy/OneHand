import { Globe, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, LinkedinIcon, XSocialIcon } from './BrandSvg';

export function Footer() {
  const year = Math.max(2026, new Date().getFullYear());

  return (
    <footer className="dark-surface bg-black text-white border-t border-[#1F1F1F]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div>
            <a
              href="#inicio"
              aria-label="Volver arriba - Oh! One Hand"
              className="inline-block"
            >
              <BrandLogo variant="light" size="md" className="items-start" />
            </a>
            <p className="mt-4 text-sm text-white/75 font-medium tracking-tight">
              {SITE_CONFIG.brand.tagline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-14">
            <nav aria-label="Navegación del pie de página">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50 mb-3.5">
                Navegación
              </p>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contacto"
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50 mb-3.5">
                Canales
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.brand.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sitio Web"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                >
                  <Globe size={16} strokeWidth={1.7} />
                </a>
                <a
                  href={SITE_CONFIG.social.x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                >
                  <XSocialIcon size={16} />
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                >
                  <InstagramIcon size={16} />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
                >
                  <MessageCircle size={16} strokeWidth={1.7} />
                </a>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="mt-4 inline-block text-xs text-white/60 hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {year} Oh! <span className="one-hand-label text-white/75">One Hand</span>. Todos los derechos reservados.
          </p>
          <p>Inteligencia artificial, automatizaciones y diseño web.</p>
        </div>
      </div>
    </footer>
  );
}
