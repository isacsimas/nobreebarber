import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { MagneticWrapper, SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenBooking }) => {
  const openDirectWhatsapp = () => {
    const encoded = encodeURIComponent(
      'Olá! Gostaria de agendar um horário na Nobre Barber.'
    );
    window.open(`https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-10 sm:py-20 bg-[#09090b] border-t border-white/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading tracking-[0.03em] text-[#f4f4f2] uppercase leading-[0.98] max-w-xl text-balance">
              <SplitTextReveal
                text="SEU ESTILO MERECE UM PADRÃO À ALTURA."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end gap-2.5 sm:gap-3">
            <Reveal direction="up" delay={140} className="w-full sm:w-auto">
              <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={openDirectWhatsapp}
                  className="group/cta w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-none btn-primary-gold min-h-[46px] px-8 py-3.5 bg-[#c5a869] text-black text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
                >
                  <span>Agendar pelo WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1" />
                </button>
              </MagneticWrapper>
            </Reveal>

            <Reveal direction="up" delay={190}>
              <button
                type="button"
                onClick={onOpenBooking}
                className="min-h-[36px] text-xs text-neutral-400 hover:text-[#c5a869] underline underline-offset-4 transition-colors duration-300 cursor-pointer self-start sm:self-end"
              >
                Personalizar serviço e horário
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
