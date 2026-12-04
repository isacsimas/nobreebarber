import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';

interface MobileBottomBarProps {
  onOpenBooking: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateVisibility = () => {
      ticking = false;
      const next = window.scrollY > 340;
      setIsVisible((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openWhatsapp = () => {
    const encoded = encodeURIComponent(BARBER_CONFIG.contact.whatsappDefaultMessage);
    window.open(
      `https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className={`sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#09090b]/98 border-t border-white/10 px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={openWhatsapp}
          className="inline-flex items-center justify-center gap-1.5 rounded-none min-h-[42px] px-3.5 border border-white/15 text-[#f4f4f2] active:border-[#c5a869] active:text-[#c5a869] text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer shrink-0"
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#c5a869]" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 inline-flex items-center justify-center rounded-none btn-primary-gold min-h-[42px] px-4 bg-[#c5a869] text-black text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer whitespace-nowrap"
        >
          Agendar horário
        </button>
      </div>
    </div>
  );
};
