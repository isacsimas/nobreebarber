import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { BARBER_CONFIG } from '../data/barberConfig';
import {
  EDITORIAL_EASE,
  ScrollParallaxFrame,
  SplitTextReveal,
  useEditorialInView,
  useIsDesktop,
} from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

interface AnimatedStatProps {
  value: string;
  delay?: number;
}

const AnimatedStat: React.FC<AnimatedStatProps> = ({ value, delay = 0 }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value);
      return;
    }

    const match = value.match(/^([\d.,]+)(.*)$/);
    if (!match) return;

    const rawNum = match[1];
    const suffix = match[2] || '';
    const isDecimal = value.includes('.') && !rawNum.includes('000');
    const hasThousandsSep = rawNum.includes('.') && rawNum.split('.')[1]?.length === 3;
    const hasLeadingZero = rawNum.startsWith('0') && rawNum.length > 1 && !isDecimal;
    const targetNum = hasThousandsSep
      ? parseFloat(rawNum.replace(/\./g, ''))
      : parseFloat(rawNum);

    if (Number.isNaN(targetNum)) return;

    const runCount = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 1150;
      const startTime = performance.now() + delay;

      const tick = (now: number) => {
        if (now < startTime) {
          requestAnimationFrame(tick);
          return;
        }
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = targetNum * eased;

        if (elapsed >= 1) {
          setDisplayValue(value);
          return;
        }

        if (isDecimal) {
          setDisplayValue(`${current.toFixed(1)}${suffix}`);
        } else if (hasThousandsSep) {
          const formatted = Math.round(current).toLocaleString('pt-BR');
          setDisplayValue(`${formatted}${suffix}`);
        } else if (hasLeadingZero) {
          const intVal = Math.round(current);
          setDisplayValue(`${intVal < 10 ? `0${intVal}` : intVal}${suffix}`);
        } else {
          setDisplayValue(`${Math.round(current)}${suffix}`);
        }

        requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 40 && rect.bottom >= 0) {
      runCount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '20px 0px 40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, delay]);

  return (
    <div ref={ref} className="text-2xl sm:text-4xl font-heading text-[#f4f4f2] tabular-nums">
      {displayValue}
    </div>
  );
};

export const AboutSection: React.FC = () => {
  const { ref: frameRef, isVisible: frameVisible, shouldReduceMotion } = useEditorialInView(false);
  const isDesktop = useIsDesktop(768);

  return (
    <section id="barbearia" className="py-11 sm:py-20 lg:py-24 bg-[#0d0d10] border-y border-white/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Coluna Esquerda: Texto Editorial e Dados */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f4f4f2] uppercase leading-tight max-w-md text-balance">
              <SplitTextReveal
                text="DETALHES QUE FAZEM A DIFERENÇA."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>

            <Reveal variant="line" delay={140}>
              <div className="w-8 h-px bg-[#c5a869] my-3.5 sm:my-5" />
            </Reveal>

            <Reveal direction="up" delay={180}>
              <p className="text-[15px] sm:text-base text-neutral-200 leading-relaxed mb-3 sm:mb-4 max-w-xl">
                Na Nobre Barber, cada atendimento combina técnica, cuidado e atenção aos detalhes. Do primeiro contato ao acabamento final, tudo é pensado para entregar um resultado à altura do seu estilo.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6 sm:mb-8 max-w-xl">
                O ambiente foi projetado para oferecer calma e foco: horário reservado sem espera, café passado na hora e profissionais que respeitam as proporções naturais de cada cliente.
              </p>
            </Reveal>

            {/* Linha superior desenhada + Indicadores com contagem animada */}
            <Reveal variant="line" delay={120}>
              <div className="h-px w-full bg-white/10" />
            </Reveal>
            <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-4 sm:pt-6">
              {BARBER_CONFIG.stats.map((stat, idx) => (
                <Reveal key={stat.label} direction="up" delay={160 + idx * 75}>
                  <div className="group">
                    <AnimatedStat value={stat.value} delay={120 + idx * 95} />
                    <div className="text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#c5a869] mt-1 leading-tight">
                      {stat.label}
                    </div>
                    <div className="text-xs text-neutral-500 hidden sm:block mt-1">
                      {stat.note}
                    </div>
                    <div className="hidden sm:block h-px w-0 group-hover:w-8 bg-[#c5a869]/65 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] mt-2.5" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Fotografia Editorial com Parallax no Scroll e Traçado Arquitetônico */}
          <div ref={frameRef} className="lg:col-span-6 order-1 lg:order-2 relative">
            <Reveal variant="curtain" delay={100} duration={950}>
              <div className="group relative overflow-hidden bg-[#09090b]">
                <ScrollParallaxFrame yRange={[-16, 16]} scaleRange={[1.08, 1]}>
                  <img
                    src={BARBER_CONFIG.media.about}
                    alt="Instrumentos de corte e barbearia na Nobre Barber"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/10] sm:aspect-[5/4] object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </ScrollParallaxFrame>

                {/* Cantos arquitetônicos desenhados no reveal (GPU CSS no mobile e Motion no desktop) */}
                {!shouldReduceMotion && (
                  isDesktop ? (
                    <>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={frameVisible ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 0.7, delay: 0.35, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute top-4 left-4 w-7 h-px bg-[#c5a869]/75 origin-left"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleY: 0 }}
                        animate={frameVisible ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute top-4 left-4 w-px h-7 bg-[#c5a869]/75 origin-top"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={frameVisible ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 0.7, delay: 0.48, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute bottom-4 right-4 w-7 h-px bg-[#c5a869]/75 origin-right"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleY: 0 }}
                        animate={frameVisible ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute bottom-4 right-4 w-px h-7 bg-[#c5a869]/75 origin-bottom"
                      />
                    </>
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        style={{
                          transform: frameVisible ? 'scaleX(1)' : 'scaleX(0)',
                          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 240ms',
                        }}
                        className="pointer-events-none absolute top-3 left-3 w-5 h-px bg-[#c5a869]/75 origin-left"
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          transform: frameVisible ? 'scaleY(1)' : 'scaleY(0)',
                          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 300ms',
                        }}
                        className="pointer-events-none absolute top-3 left-3 w-px h-5 bg-[#c5a869]/75 origin-top"
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          transform: frameVisible ? 'scaleX(1)' : 'scaleX(0)',
                          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 340ms',
                        }}
                        className="pointer-events-none absolute bottom-3 right-3 w-5 h-px bg-[#c5a869]/75 origin-right"
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          transform: frameVisible ? 'scaleY(1)' : 'scaleY(0)',
                          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 400ms',
                        }}
                        className="pointer-events-none absolute bottom-3 right-3 w-px h-5 bg-[#c5a869]/75 origin-bottom"
                      />
                    </>
                  )
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
