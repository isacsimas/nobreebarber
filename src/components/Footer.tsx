import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { Reveal } from './ScrollReveal';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'A Barbearia', href: '#barbearia' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#070709] border-t border-white/8 pt-8 pb-20 sm:py-12 text-neutral-400">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <Reveal direction="up" delay={40}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 pb-6 sm:pb-7">
            <div className="text-center md:text-left">
              <div className="inline-flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-heading tracking-[0.14em] text-[#f4f4f2]">
                  NOBRE
                </span>
                <span className="text-[11px] font-medium tracking-[0.34em] uppercase text-[#c5a869]">
                  BARBER
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Precisão em cada detalhe. Presença em cada estilo.
              </p>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs font-medium tracking-[0.06em] text-neutral-400">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="hover-gold-line py-0.5 hover:text-[#f4f4f2] transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.16em]">
              <a
                href={`https://instagram.com/${BARBER_CONFIG.contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-gold-line py-0.5 text-neutral-400 hover:text-[#c5a869] transition-colors duration-300 uppercase"
              >
                Instagram
              </a>
              <span className="text-neutral-700" aria-hidden="true">·</span>
              <a
                href={`https://wa.me/${BARBER_CONFIG.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-gold-line py-0.5 text-neutral-400 hover:text-[#c5a869] transition-colors duration-300 uppercase"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="line" delay={100} className="h-px bg-white/8 w-full" />

        <Reveal direction="up" delay={140}>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div>
              © 2026 {BARBER_CONFIG.brand.name}. Todos os direitos reservados.
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-none text-neutral-400 hover:text-[#c5a869] transition-colors duration-300 cursor-pointer text-[11px] uppercase tracking-[0.16em] group"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};
