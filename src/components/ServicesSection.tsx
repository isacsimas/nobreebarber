import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BARBER_CONFIG, ServiceItem } from '../data/barberConfig';
import { MagneticWrapper, SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="servicos" className="py-11 sm:py-20 lg:py-24 bg-[#09090b]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Coluna Esquerda: Título e Ação */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f4f4f2] uppercase">
              <SplitTextReveal text="SERVIÇOS" baseDelay={0.04} duration={0.7} />
            </h2>

            <Reveal variant="line" delay={140}>
              <div className="w-8 h-px bg-[#c5a869] my-3.5 sm:my-4" />
            </Reveal>

            <Reveal direction="up" delay={180}>
              <MagneticWrapper strength={0.16} className="inline-block">
                <button
                  type="button"
                  onClick={() => onSelectService('corte-barba')}
                  className="group mt-2 inline-flex items-center justify-center gap-2 rounded-none btn-fill-gold min-h-[42px] px-6 py-2.5 sm:py-3 border border-white/20 text-xs font-medium uppercase tracking-[0.16em] text-[#f4f4f2] cursor-pointer"
                >
                  <span>Consultar horários</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticWrapper>
            </Reveal>
          </div>

          {/* Coluna Direita: Lista de Preços Limpa e Refinada */}
          <div className="lg:col-span-8">
            <Reveal variant="line" delay={80}>
              <div className="h-px w-full bg-white/10" />
            </Reveal>

            {BARBER_CONFIG.services.map((service: ServiceItem, index: number) => (
              <Reveal key={service.id} direction="up" delay={45 + index * 45} distance={12}>
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="w-full text-left group py-3.5 sm:py-5 border-b border-white/10 hover:border-[#c5a869]/45 transition-colors duration-300 cursor-pointer block"
                >
                  <div className="flex items-baseline justify-between gap-3 sm:gap-4">
                    <div className="flex items-baseline gap-2.5 sm:gap-3.5 min-w-0">
                      <span className="text-[11px] tabular-nums text-neutral-500 group-hover:text-[#c5a869] transition-colors duration-300 shrink-0">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      <h3 className="text-lg sm:text-2xl font-heading tracking-[0.04em] text-[#f4f4f2] group-hover:text-white transition-colors duration-300 truncate">
                        {service.name}
                      </h3>
                      {service.badge && (
                        <span className="text-[10px] sm:text-[11px] tracking-wide text-[#c5a869] opacity-85 group-hover:opacity-100 transition-opacity duration-300 shrink-0">
                          · {service.badge}
                        </span>
                      )}
                    </div>

                    <div className="text-lg sm:text-2xl font-heading text-[#c5a869] opacity-90 group-hover:opacity-100 tabular-nums whitespace-nowrap shrink-0 transition-opacity duration-300">
                      {service.formattedPrice}
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 sm:gap-4 mt-1 sm:mt-1.5 sm:pl-7">
                    <p className="text-[13px] sm:text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300 leading-snug sm:leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-500 group-hover:text-[#c5a869] transition-colors duration-300 tabular-nums shrink-0">
                      <span>{service.durationMinutes} min</span>
                      <ArrowUpRight className="hidden sm:inline-block w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
