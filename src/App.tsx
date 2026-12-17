/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { FooterAndCta } from './components/FooterAndCta';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowAndProof } from './components/HowAndProof';
import { LegalModals, ModalId } from './components/LegalModals';
import { MobileDock } from './components/MobileDock';
import { ProblemPicker } from './components/ProblemPicker';
import { ServicesSection } from './components/ServicesSection';
import { TrustStrip } from './components/TrustStrip';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [formFocused, setFormFocused] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      els.forEach((el) => el.classList.add('in'));
    }
  }, []);

  const handleSelectAndScroll = useCallback((service: string) => {
    setSelectedService(service);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);
  }, []);

  const handleOpenModal = useCallback((id: ModalId, triggerEl: HTMLButtonElement) => {
    lastFocusRef.current = triggerEl;
    setActiveModal(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    lastFocusRef.current?.focus();
    lastFocusRef.current = null;
  }, []);

  const dockVisible = activeModal === null && !formFocused;

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <TrustStrip />
        <ProblemPicker onSelectService={handleSelectAndScroll} />
        <ServicesSection onSelectService={handleSelectAndScroll} />
        <HowAndProof />
        <BookingSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
          nameInputRef={nameInputRef}
          onFormFocusChange={setFormFocused}
        />
        <FaqSection />
        <FooterAndCta onOpenModal={handleOpenModal} />
      </main>
      <MobileDock visible={dockVisible} />
      <LegalModals activeModal={activeModal} onClose={handleCloseModal} />
    </>
  );
}
