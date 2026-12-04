import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'A Barbearia', href: '#barbearia' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#inicio');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setIsScrolled((prev) => {
        const next = scrollY > 36;
        return prev === next ? prev : next;
      });

      if (progressBarRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Rastreamento da seção ativa via IntersectionObserver sem leituras de layout no scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 54 : 72;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const indicatorHref = hoveredHref || activeSection;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 header-enter transition-[padding,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'py-2.5 sm:py-3.5 bg-[#09090b]/96 md:bg-[#09090b]/94 md:backdrop-blur-md border-b border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.32)]'
          : 'py-3 sm:py-5 bg-[#09090b]/75 md:bg-[#09090b]/40 md:backdrop-blur-[3px] border-b border-white/5'
      }`}
    >
      {/* Linha contínua de progresso de leitura via GPU transform */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c5a869]/90 origin-left pointer-events-none"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 flex items-center justify-between gap-4 sm:gap-6">
        {/* Marca com personalidade tipográfica */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, '#inicio')}
          className="inline-flex items-baseline gap-2 group whitespace-nowrap shrink-0 transition-opacity duration-300 hover:opacity-90"
        >
          <span className="font-heading text-xl sm:text-2xl tracking-[0.14em] text-[#f4f4f2] group-hover:text-white transition-colors duration-300">
            NOBRE
          </span>
          <span className="text-[10px] font-medium tracking-[0.32em] uppercase text-[#c5a869] transition-colors duration-300">
            BARBER
          </span>
        </a>

        {/* Navegação horizontal com indicador compartilhado layoutId no desktop */}
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-8 text-[12px] font-medium tracking-[0.06em] text-neutral-400"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            const showLine = indicatorHref === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1.5 transition-colors duration-300 whitespace-nowrap ${
                  isActive || showLine ? 'text-[#f4f4f2]' : 'text-neutral-400 hover:text-[#f4f4f2]'
                }`}
              >
                {link.label}
                {showLine && (
                  <motion.span
                    layoutId="header-nav-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#c5a869]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Ação principal retangular + menu mobile animado */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center rounded-none btn-fill-gold px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#f4f4f2] border border-[#c5a869]/55 whitespace-nowrap cursor-pointer"
          >
            Agendar horário
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-w-[40px] min-h-[40px] inline-flex flex-col items-center justify-center gap-1.5 -mr-1.5 text-neutral-200 hover:text-[#f4f4f2] transition-colors duration-200 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`w-5 h-px bg-current block origin-center transition-transform duration-200 ${
                mobileMenuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
              }`}
            />
            <span
              className={`w-5 h-px bg-current block origin-center transition-transform duration-200 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-[#09090b] border-b border-white/10"
          >
            <nav className="px-5 py-4 flex flex-col text-sm text-neutral-300">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{ animationDelay: `${index * 40}ms` }}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`menu-link-enter min-h-[44px] flex items-center justify-between border-b border-white/8 transition-colors duration-200 ${
                      isActive ? 'text-[#c5a869]' : 'active:text-[#c5a869]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-4 h-px bg-[#c5a869]" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-4 pb-1 menu-link-enter" style={{ animationDelay: `${NAV_LINKS.length * 40}ms` }}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full rounded-none btn-primary-gold min-h-[44px] py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] bg-[#c5a869] text-black cursor-pointer"
                >
                  Agendar horário
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
