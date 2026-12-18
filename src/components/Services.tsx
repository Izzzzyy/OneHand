import { ArrowUpRight, AppWindow, Settings } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../config/site';
import { RobotSmileIcon } from './BrandSvg';
import { Reveal } from './Reveal';

function ServiceIcon({ id }: { id: ServiceItem['id'] }) {
  if (id === 'automatizaciones') {
    return <Settings size={30} strokeWidth={1.6} className="text-black" aria-hidden="true" />;
  }
  if (id === 'web') {
    return <AppWindow size={30} strokeWidth={1.6} className="text-black" aria-hidden="true" />;
  }
  return <RobotSmileIcon size={34} variant="on-light" />;
}

export function Services() {
  return (
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#555555]">
                Servicios
              </p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] text-black">
                Tecnología práctica para operar mejor.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#555555] max-w-sm">
              Tres pilares diseñados para ahorrar horas operativas y convertir más visitas en clientes.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 70}>
              <a
                href="#contacto"
                className="group h-full rounded-2xl border border-[#DCDCDC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-black hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] flex items-center justify-center group-hover:border-black/30 transition-colors">
                      <ServiceIcon id={service.id} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-[#555555] opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>

                  <h3 className="mt-7 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-black">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#555555]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-medium text-black">
                  <span>{service.highlight}</span>
                  <span className="text-[#555555] group-hover:text-black transition-colors">
                    Consultar
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
