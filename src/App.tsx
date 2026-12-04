/**
 * NOBRE BARBER - Website Oficial de Demonstração Premium
 * 
 * Desenvolvido com padrões de agência de design e desenvolvimento web:
 * - Paleta Preto + Dourado + Off-white
 * - Tipografia editorial de alto impacto
 * - Scroll reveal com Intersection Observer
 * - Modal de agendamento interativo com despacho para WhatsApp
 * - Arquitetura de configuração centralizada em barberConfig.ts
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  // Estado do Modal de Agendamento
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);

  // Handlers de Agendamento
  const handleOpenBooking = (serviceId?: string) => {
    setBookingServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleSelectService = (serviceId: string) => {
    handleOpenBooking(serviceId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090b] text-[#f4f4f2] selection:bg-[#c5a869] selection:text-black relative">
        {/* Top Header Fixo */}
        <Header onOpenBooking={() => handleOpenBooking()} />

        {/* Conteúdo Principal */}
        <main id="main-content">
          <Hero onOpenBooking={() => handleOpenBooking()} />
          <ServicesSection onSelectService={handleSelectService} />
          <AboutSection />
          <ReviewsSection />
          <LocationHoursSection />
          <FinalCtaSection onOpenBooking={() => handleOpenBooking()} />
        </main>

        {/* Rodapé Minimalista */}
        <Footer />

        {/* Barra Discreta Fixa Mobile (aparece após o Hero) */}
        <MobileBottomBar onOpenBooking={() => handleOpenBooking()} />

        {/* Modal de Agendamento Interativo */}
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialServiceId={bookingServiceId}
        />
      </div>
    </MotionConfig>
  );
}
