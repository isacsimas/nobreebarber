import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { EDITORIAL_EASE, SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

export const LocationHoursSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${BARBER_CONFIG.contact.address.street}, ${BARBER_CONFIG.contact.address.city} - ${BARBER_CONFIG.contact.address.state}`;

  const copyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullAddress);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = fullAddress;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const openWhatsapp = () => {
    const encoded = encodeURIComponent(BARBER_CONFIG.contact.whatsappDefaultMessage);
    window.open(`https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const openInstagram = () => {
    window.open(`https://instagram.com/${BARBER_CONFIG.contact.instagram}`, '_blank', 'noopener,noreferrer');
  };

  const openMaps = () => {
    window.open(BARBER_CONFIG.contact.googleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-11 sm:py-20 lg:py-24 bg-[#0d0d10] border-t border-white/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="mb-6 sm:mb-10">
          <div className="pb-4 sm:pb-6">
            <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f4f4f2] uppercase">
              <SplitTextReveal
                text="VISITE NOSSO ESPAÇO."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>
          </div>
          <Reveal variant="line" delay={140} className="h-px bg-white/10 w-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
          {/* Endereço e Horários */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-7">
            <Reveal direction="up" delay={70}>
              <div>
                <h3 className="text-2xl font-heading tracking-[0.04em] text-[#f4f4f2]">
                  {BARBER_CONFIG.brand.name}
                </h3>
                <p className="text-base text-neutral-200 mt-1 sm:mt-1.5">
                  {BARBER_CONFIG.contact.address.street}
                </p>
                <p className="text-sm text-neutral-400">
                  {BARBER_CONFIG.contact.address.district} — {BARBER_CONFIG.contact.address.city} / {BARBER_CONFIG.contact.address.state}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  {BARBER_CONFIG.contact.address.reference}
                </p>

                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex items-center gap-2 rounded-none min-h-[38px] py-1.5 text-xs text-neutral-400 hover:text-[#c5a869] transition-colors duration-300 cursor-pointer mt-2 group overflow-hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="inline-flex items-center gap-2 text-[#c5a869]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Endereço copiado</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                        <span>Copiar endereço</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </Reveal>

            <div>
              <Reveal variant="line" delay={110} className="h-px bg-white/10 w-full mb-5 sm:mb-6" />
              <Reveal direction="up" delay={120}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#c5a869] mb-2 sm:mb-3">
                  Horários
                </p>
              </Reveal>

              <div>
                {BARBER_CONFIG.contact.hours.map((schedule, index) => (
                  <Reveal
                    key={schedule.days}
                    direction="up"
                    delay={140 + index * 50}
                    distance={10}
                  >
                    <div className="flex items-baseline justify-between py-2 sm:py-2.5 group">
                      <span className="text-xs sm:text-sm font-medium tracking-[0.1em] uppercase text-neutral-200 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-white">
                        {schedule.days}
                      </span>
                      <span
                        className={`text-sm tracking-[0.08em] font-heading tabular-nums transition-colors duration-300 ${
                          schedule.isOpen ? 'text-[#f4f4f2] group-hover:text-[#c5a869]' : 'text-neutral-500'
                        }`}
                      >
                        {schedule.time}
                      </span>
                    </div>
                    <Reveal
                      variant="line"
                      delay={170 + index * 50}
                      className="h-px bg-white/8 w-full"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Canais Diretos com Botões Retangulares */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Reveal direction="up" delay={100}>
              <div>
                <h3 className="text-2xl font-heading tracking-[0.04em] text-[#f4f4f2] mb-4 sm:mb-5">
                  CANAIS DIRETOS
                </h3>

                <div className="space-y-2.5 sm:space-y-3">
                  <button
                    type="button"
                    onClick={openWhatsapp}
                    className="w-full flex items-center justify-between rounded-none btn-primary-gold min-h-[46px] px-5 py-3.5 bg-[#c5a869] text-black text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer group"
                  >
                    <span>WhatsApp</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums font-medium">
                      <span>{BARBER_CONFIG.contact.whatsappDisplay}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={openInstagram}
                    className="w-full flex items-center justify-between rounded-none btn-fill-gold min-h-[46px] px-5 py-3.5 border border-white/15 text-[#f4f4f2] text-xs font-medium uppercase tracking-[0.16em] cursor-pointer group"
                  >
                    <span>Instagram</span>
                    <span className="inline-flex items-center gap-1.5 text-neutral-400 group-hover:text-[#c5a869] normal-case tracking-normal transition-colors duration-300">
                      <span>@{BARBER_CONFIG.contact.instagram}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={openMaps}
                    className="w-full flex items-center justify-between rounded-none btn-fill-gold min-h-[46px] px-5 py-3.5 border border-white/15 text-[#f4f4f2] text-xs font-medium uppercase tracking-[0.16em] cursor-pointer group"
                  >
                    <span>Como chegar</span>
                    <span className="inline-flex items-center gap-1.5 text-neutral-400 group-hover:text-[#c5a869] normal-case tracking-normal transition-colors duration-300">
                      <span>Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
