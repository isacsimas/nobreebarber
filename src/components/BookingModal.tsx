import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BARBER_CONFIG, ServiceItem } from '../data/barberConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || BARBER_CONFIG.services[0].id
  );

  // Próximas datas disponíveis (hoje + 5 dias)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (d.getDay() !== 0) {
        const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        dates.push({
          dateStr: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
          dayName: dayNames[d.getDay()],
          fullDate: d.toISOString().split('T')[0],
        });
      }
    }
    return dates;
  };

  const availableDates = generateDates();
  const [selectedDate, setSelectedDate] = useState<string>(availableDates[0]?.dateStr || '');

  const timeSlots = [
    '09:30', '10:30', '11:30', '14:00', '15:00', '16:30', '17:30', '18:30', '19:15',
  ];
  const [selectedTime, setSelectedTime] = useState<string>('15:00');
  const [clientName, setClientName] = useState<string>('');

  useEffect(() => {
    if (initialServiceId) setSelectedServiceId(initialServiceId);
  }, [initialServiceId, isOpen]);

  // Fechar com tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const currentService =
    BARBER_CONFIG.services.find((s) => s.id === selectedServiceId) || BARBER_CONFIG.services[0];

  const handleConfirmWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    const namePart = clientName.trim() ? `• Nome: ${clientName.trim()}\n` : '';
    const message =
      `Olá! Gostaria de agendar um horário na Nobre Barber:\n` +
      `${namePart}• Serviço: ${currentService.name} (${currentService.formattedPrice})\n` +
      `• Data: ${selectedDate}\n` +
      `• Horário: ${selectedTime}\n\n` +
      `Por favor, poderiam confirmar a disponibilidade?`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encoded}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 sm:bg-black/85 sm:backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="booking-panel"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#0e0e11] border border-white/15 p-5 sm:p-8 text-[#f4f4f2]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-neutral-400 hover:text-[#c5a869] transition-colors p-2 cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 pb-5 border-b border-white/10">
              <h2 className="text-2xl sm:text-3xl font-heading tracking-[0.04em] text-[#f4f4f2]">
                RESERVAR HORÁRIO
              </h2>
            </div>

            <form onSubmit={handleConfirmWhatsapp} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-neutral-400 font-medium mb-2">
                  Seu Nome (Opcional)
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Como prefere ser chamado"
                  className="w-full rounded-none bg-[#151519] border border-white/10 focus:border-[#c5a869] text-[#f4f4f2] text-sm px-4 py-3 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-neutral-400 font-medium mb-2.5">
                  Serviço
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BARBER_CONFIG.services.map((service: ServiceItem) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`rounded-none text-left p-3 border transition-colors duration-200 text-sm flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'border-[#c5a869] bg-[#c5a869]/10 text-[#f4f4f2]'
                            : 'border-white/10 bg-[#151519] text-neutral-300 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <div className="font-heading tracking-wide text-base">{service.name}</div>
                          <div className="text-xs text-neutral-400 tabular-nums">{service.durationMinutes} min</div>
                        </div>
                        <div className="text-sm font-semibold text-[#c5a869] tabular-nums">
                          {service.formattedPrice}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-neutral-400 font-medium mb-2.5">
                  Dia
                </label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {availableDates.map((d) => {
                    const isSelected = selectedDate === d.dateStr;
                    return (
                      <button
                        type="button"
                        key={d.dateStr}
                        onClick={() => setSelectedDate(d.dateStr)}
                        className={`rounded-none px-3 py-2 shrink-0 border text-center transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[#c5a869] bg-[#c5a869]/10 text-[#f4f4f2]'
                            : 'border-white/10 bg-[#151519] text-neutral-400 hover:border-white/25'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                          {d.dayName}
                        </div>
                        <div className="text-sm font-semibold tabular-nums">{d.dateStr}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-neutral-400 font-medium mb-2.5">
                  Horário
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`rounded-none py-2 text-center border text-xs tracking-wide tabular-nums transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[#c5a869] bg-[#c5a869]/15 text-[#f4f4f2] font-semibold'
                            : 'border-white/10 bg-[#151519] text-neutral-400 hover:border-white/25'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-[#151519] border border-[#c5a869]/35 text-xs text-neutral-300 flex items-center justify-between">
                <div>
                  <div className="text-[#f4f4f2] font-medium">
                    {currentService.name}
                  </div>
                  <div className="text-neutral-400 mt-0.5 tabular-nums">
                    {selectedDate} às {selectedTime} ({currentService.durationMinutes} min)
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-neutral-400">Valor</div>
                  <div className="text-base font-semibold text-[#c5a869] tabular-nums">
                    {currentService.formattedPrice}
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full rounded-none btn-primary-gold py-3.5 px-6 bg-[#c5a869] text-black font-semibold text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Confirmar pelo WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
