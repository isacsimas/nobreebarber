import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { BARBER_CONFIG } from '../data/barberConfig';
import {
  EDITORIAL_EASE,
  MagneticWrapper,
  SplitTextReveal,
  useIsDesktop,
} from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

interface HeroProps {
  onOpenBooking: () => void;
}

const HeroContentInner: React.FC<{
  onOpenBooking: () => void;
  scrollToAbout: (e: React.MouseEvent) => void;
}> = ({ onOpenBooking, scrollToAbout }) => (
  <div className="max-w-xl">
      <h1 className="text-[2.15rem] sm:text-[3rem] lg:text-[3.5rem] font-heading leading-[0.97] tracking-[0.03em] text-[#f4f4f2] uppercase text-balance">
        <SplitTextReveal
          text="PRECISÃO EM CADA DETALHE."
          immediate
          baseDelay={0.08}
          wordStagger={0.055}
          duration={0.76}
        />
        <SplitTextReveal
          text="PRESENÇA EM CADA ESTILO."
          immediate
          baseDelay={0.28}
          wordStagger={0.055}
          duration={0.76}
        />
      </h1>

      <Reveal immediate variant="line" delay={440} duration={700}>
        <div className="w-8 h-px bg-[#c5a869] my-3.5 sm:my-5" />
      </Reveal>

      <Reveal immediate direction="up" delay={500} duration={720} distance={14}>
        <p className="text-[14px] sm:text-base text-neutral-300 leading-relaxed max-w-md">
          {BARBER_CONFIG.brand.subSlogan}
        </p>
      </Reveal>

      <Reveal immediate direction="up" delay={580} duration={740} distance={14}>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mt-5 sm:mt-7">
          <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-none btn-primary-gold min-h-[44px] px-7 py-3 sm:py-3.5 bg-[#c5a869] text-black text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
            >
              <span>Agendar horário</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </button>
          </MagneticWrapper>

          <MagneticWrapper strength={0.14} className="w-full sm:w-auto">
            <a
              href="#barbearia"
              onClick={scrollToAbout}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-none btn-fill-gold min-h-[44px] px-7 py-3 sm:py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f4f4f2] border border-white/20 cursor-pointer whitespace-nowrap text-center"
            >
              Conhecer a barbearia
            </a>
          </MagneticWrapper>
        </div>
      </Reveal>
    </div>
);

const DesktopHeroWithParallax: React.FC<{
  onOpenBooking: () => void;
  scrollToAbout: (e: React.MouseEvent) => void;
  scrollToServices: (e: React.MouseEvent) => void;
}> = ({ onOpenBooking, scrollToAbout, scrollToServices }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.2,
  });

  const bgY = useTransform(smoothScroll, [0, 1], [0, 95]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.07]);
  const bgOpacity = useTransform(smoothScroll, [0, 1], [1, 0.42]);
  const contentY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.78, 1], [1, 0.9, 0.15]);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative min-h-[82vh] lg:min-h-[84vh] lg:max-h-[840px] flex flex-col justify-between pt-28 pb-8 bg-[#09090b] overflow-hidden"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 z-0 hero-media-enter overflow-hidden will-change-transform"
      >
        <img
          src={BARBER_CONFIG.media.hero}
          alt="Barbeiro em atendimento na Nobre Barber"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[64%_center] select-none hero-ken-burns"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/55" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10 w-full my-auto py-10 will-change-transform"
      >
        <HeroContentInner
          onOpenBooking={onOpenBooking}
          scrollToAbout={scrollToAbout}
        />
      </motion.div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10 w-full">
        <Reveal immediate variant="line" delay={620} duration={800} className="h-px bg-white/10 w-full" />
        <Reveal immediate direction="up" delay={680} duration={720} distance={8}>
          <div className="pt-5 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-neutral-400 gap-3">
            <span className="tabular-nums">
              {BARBER_CONFIG.contact.address.street} · Seg a Sáb, 09:00 — 20:00
            </span>
            <a
              href="#servicos"
              onClick={scrollToServices}
              className="group inline-flex items-center gap-1.5 hover:text-[#c5a869] transition-colors duration-300 shrink-0 ml-auto py-1"
            >
              <span>Explorar serviços</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: EDITORIAL_EASE }}
                className="inline-block"
              >
                ↓
              </motion.span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const isDesktop = useIsDesktop(768);
  const shouldReduceMotion = useReducedMotion();

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#barbearia');
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 54 : 72;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#servicos');
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 54 : 72;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  if (isDesktop && !shouldReduceMotion) {
    return (
      <DesktopHeroWithParallax
        onOpenBooking={onOpenBooking}
        scrollToAbout={scrollToAbout}
        scrollToServices={scrollToServices}
      />
    );
  }

  return (
    <section
      id="inicio"
      className="relative min-h-[72svh] sm:min-h-[82vh] flex flex-col justify-between pt-20 sm:pt-28 pb-5 sm:pb-8 bg-[#09090b] overflow-hidden"
    >
      <div className="absolute inset-0 z-0 hero-media-enter overflow-hidden">
        <img
          src={BARBER_CONFIG.media.hero}
          alt="Barbeiro em atendimento na Nobre Barber"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[72%_20%] sm:object-[64%_center] select-none hero-ken-burns"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 sm:via-[#09090b]/75 to-[#09090b]/25 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/55" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 w-full my-auto py-5 sm:py-10">
        <HeroContentInner
          onOpenBooking={onOpenBooking}
          scrollToAbout={scrollToAbout}
        />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 w-full">
        <Reveal immediate variant="line" delay={560} duration={700} className="h-px bg-white/10 w-full" />
        <Reveal immediate direction="up" delay={620} duration={680} distance={10}>
          <div className="pt-3.5 sm:pt-5 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-neutral-400 gap-3">
            <span className="truncate sm:whitespace-normal tabular-nums">
              <span className="sm:hidden">Seg a Sáb · 09:00 — 20:00</span>
              <span className="hidden sm:inline">{BARBER_CONFIG.contact.address.street} · Seg a Sáb, 09:00 — 20:00</span>
            </span>
            <a
              href="#servicos"
              onClick={scrollToServices}
              className="group inline-flex items-center gap-1.5 hover:text-[#c5a869] transition-colors duration-300 shrink-0 ml-auto py-1"
            >
              <span>Explorar serviços</span>
              <span aria-hidden="true" className="inline-block hero-arrow-float">
                ↓
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
