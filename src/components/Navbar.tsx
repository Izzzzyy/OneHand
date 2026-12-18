import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../config/site';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between">
          <a
            href="#inicio"
            aria-label="Ir al inicio de Oh! One Hand"
            className="inline-flex items-center rounded-lg py-1"
            onClick={() => setMenuOpen(false)}
          >
            <BrandLogo variant="dark" size="sm" className="sm:w-24" />
          </a>

          {/* Navegación escritorio */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8"
          >
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[#555555] hover:text-black transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-black text-white text-sm font-medium px-6 py-2.5 hover:bg-[#141414] transition-colors"
            >
              Contacto
            </a>
          </nav>

          {/* Botón menú móvil */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCDCDC] text-black hover:border-black transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </header>

      {/* Menú móvil desplegable monocromático fuera de <header> para evitar containing block por backdrop-filter */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 z-40 bg-white border-t border-[#E5E5E5] transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0 visible'
            : 'opacity-0 pointer-events-none -translate-y-2 invisible'
        }`}
      >
        <nav
          aria-label="Navegación móvil"
          className="flex flex-col justify-between h-full px-6 py-8 overflow-y-auto"
        >
          <ul className="flex flex-col divide-y divide-[#E5E5E5]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="flex items-center justify-between py-5 text-2xl font-semibold tracking-tight text-black"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-base font-light text-[#555555]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-6 space-y-4">
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="w-full inline-flex items-center justify-center rounded-full bg-black text-white text-base font-medium py-3.5 px-6 hover:bg-[#141414] transition-colors"
            >
              Contacto
            </a>
            <p className="text-center text-xs text-[#555555]">
              Automatiza. Escala. Crece.
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
