import { useState, type FormEvent } from 'react';
import { CheckCircle2, Globe, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { BrandLogo } from './BrandLogo';
import {
  InstagramIcon,
  LinkedinIcon,
  StarFourPoint,
  XSocialIcon,
} from './BrandSvg';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  business: string;
  details: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  business: '',
  details: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Ingresa tu nombre.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (!form.details.trim() || form.details.trim().length < 8) {
      nextErrors.details = 'Cuéntanos brevemente qué deseas automatizar o construir.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      if (SITE_CONFIG.contact.formWebhookUrl) {
        const res = await fetch(SITE_CONFIG.contact.formWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Webhook error');
      } else {
        // Pausa breve para feedback visual cuando no hay webhook conectado
        await new Promise((resolve) => setTimeout(resolve, 450));
      }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
  };

  const whatsappDirectText = form.name.trim()
    ? `Hola, soy ${form.name.trim()}${
        form.business.trim() ? ` (${form.business.trim()})` : ''
      }. ${form.details.trim()}`
    : undefined;

  return (
    <section
      id="contacto"
      className="bg-[#F5F5F5]/65 py-20 sm:py-28 border-t border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna izquierda: invitación y tarjeta oscura de acceso directo */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#555555]">
              Contacto
            </p>
            <h2 className="mt-2.5 text-[clamp(1.9rem,3.8vw,2.85rem)] font-bold tracking-[-0.03em] leading-[1.08] text-black">
              ¿Listo para automatizar tu negocio?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed">
              Agenda una conversación breve para revisar tus procesos actuales y detectar dónde la IA o una mejor web generan impacto real.
            </p>

            {/* Hub oscuro compacto al estilo ref-redes */}
            <div className="dark-surface mt-8 rounded-2xl bg-black text-white p-6 sm:p-7 border border-[#222222]">
              <div className="flex items-start justify-between">
                <div>
                  <BrandLogo variant="light" size="sm" className="items-start" />
                  <p className="mt-2 text-xs text-white/65">
                    Atención automatizada con IA
                  </p>
                </div>
                <StarFourPoint size={16} className="text-white/80" />
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-black text-xs sm:text-sm font-semibold py-3 px-4 hover:bg-[#F5F5F5] transition-colors"
                >
                  <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent text-white text-xs sm:text-sm font-medium py-2.5 px-4 hover:border-white/60 hover:bg-[#141414] transition-colors"
                >
                  <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>

                <div className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/10 text-white/75 text-xs py-2.5 px-4">
                  <Globe size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>Sitio Web · {SITE_CONFIG.brand.domain}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-center gap-5 text-white/75">
                <a
                  href={SITE_CONFIG.brand.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sitio web oficial"
                  className="hover:text-white transition-colors"
                >
                  <Globe size={16} strokeWidth={1.8} />
                </a>
                <a
                  href={SITE_CONFIG.social.x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X de Oh! One Hand"
                  className="hover:text-white transition-colors"
                >
                  <XSocialIcon size={16} />
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Oh! One Hand"
                  className="hover:text-white transition-colors"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Oh! One Hand"
                  className="hover:text-white transition-colors"
                >
                  <InstagramIcon size={16} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Columna derecha: formulario limpio 1px */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="rounded-2xl border border-[#DCDCDC] bg-white p-6 sm:p-10">
              {status === 'sent' ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="mx-auto w-12 h-12 rounded-full bg-black text-white flex items-center justify-center">
                    <CheckCircle2 size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-black">
                    Solicitud recibida
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#555555] leading-relaxed">
                    Gracias, <span className="text-black font-medium">{form.name}</span>. Revisaremos tu caso y te contactaremos pronto en{' '}
                    <span className="text-black font-medium">{form.email}</span>.
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(whatsappDirectText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-black text-white text-sm font-medium px-6 py-3 hover:bg-[#141414] transition-colors"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Continuar por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-black text-sm font-medium px-6 py-3 hover:border-black transition-colors"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-black mb-2"
                      >
                        Nombre *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Tu nombre completo"
                        className="w-full rounded-xl border border-[#DCDCDC] bg-white px-4 py-3 text-sm text-black placeholder:text-[#8A8A8A] focus:border-black focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-black font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-black mb-2"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="nombre@tuempresa.com"
                        className="w-full rounded-xl border border-[#DCDCDC] bg-white px-4 py-3 text-sm text-black placeholder:text-[#8A8A8A] focus:border-black focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-black font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-black mb-2"
                    >
                      Negocio / Sitio web{' '}
                      <span className="font-normal text-[#555555] normal-case tracking-normal">
                        (opcional)
                      </span>
                    </label>
                    <input
                      id="contact-business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      placeholder="Nombre de tu empresa o URL actual"
                      className="w-full rounded-xl border border-[#DCDCDC] bg-white px-4 py-3 text-sm text-black placeholder:text-[#8A8A8A] focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-black mb-2"
                    >
                      ¿Qué quieres construir o automatizar? *
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      required
                      value={form.details}
                      onChange={(e) => {
                        setForm({ ...form, details: e.target.value });
                        if (errors.details) setErrors({ ...errors, details: undefined });
                      }}
                      placeholder="Ej. Automatizar respuestas de WhatsApp, conectar formularios a nuestro CRM o renovar nuestra página web."
                      className="w-full rounded-xl border border-[#DCDCDC] bg-white px-4 py-3 text-sm text-black placeholder:text-[#8A8A8A] focus:border-black focus:outline-none transition-colors resize-y"
                    />
                    {errors.details && (
                      <p role="alert" className="mt-1.5 text-xs text-black font-medium">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <p
                      role="alert"
                      className="rounded-xl border border-black bg-[#F5F5F5] px-4 py-3 text-xs font-medium text-black"
                    >
                      No se pudo enviar el formulario en este momento. Puedes escribirnos directamente por WhatsApp o correo.
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-black text-white text-sm sm:text-base font-medium px-8 py-3.5 hover:bg-[#141414] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <span>
                        {status === 'submitting' ? 'Enviando...' : 'Solicitar demo'}
                      </span>
                      <StarFourPoint size={15} className="text-white" />
                    </button>

                    <span className="text-xs text-[#555555]">
                      Sin compromiso · Respuesta directa
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
