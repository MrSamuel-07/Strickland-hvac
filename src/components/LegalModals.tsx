import React, { useEffect, useRef } from 'react';

export type ModalId = 'privacyModal' | 'termsModal';

interface LegalModalsProps {
  activeModal: ModalId | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeModal, onClose }) => {
  const privacyCloseRef = useRef<HTMLButtonElement | null>(null);
  const termsCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeModal === 'privacyModal') {
      privacyCloseRef.current?.focus();
    } else if (activeModal === 'termsModal') {
      termsCloseRef.current?.focus();
    }
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  return (
    <>
      <div
        className={`modal${activeModal === 'privacyModal' ? ' open' : ''}`}
        id="privacyModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacyTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-card">
          <button
            ref={privacyCloseRef}
            type="button"
            className="modal-close"
            aria-label="Close privacy policy"
            onClick={onClose}
          >
            &times;
          </button>
          <h3 id="privacyTitle">Privacy Policy</h3>
          <p>
            This concept site does not collect, store, or transmit your information to a server. The
            request form runs entirely in your browser and prepares a text message in your own
            messages app. Nothing is sent until you tap send.
          </p>
          <p>
            When you text or call 912-658-2585, Strickland HVAC Company Inc receives the details you
            choose to share, such as your name, phone number, ZIP code, and a description of the
            problem. Those details are used to respond to your request and arrange service.
          </p>
          <p>
            By ticking the consent box on the form, you agree that Strickland HVAC Company Inc may
            text or call you about your request at the number you provide. Message and data rates
            may apply. Reply STOP to opt out of texts.
          </p>
          <p>
            This page sets no advertising cookies and runs no trackers. Before this site goes live,
            Strickland should replace this summary with its own full privacy policy, including how
            long customer messages are kept and who they are shared with.
          </p>
        </div>
      </div>

      <div
        className={`modal${activeModal === 'termsModal' ? ' open' : ''}`}
        id="termsModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="termsTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-card">
          <button
            ref={termsCloseRef}
            type="button"
            className="modal-close"
            aria-label="Close terms and conditions"
            onClick={onClose}
          >
            &times;
          </button>
          <h3 id="termsTitle">Terms &amp; Conditions</h3>
          <p>
            This is a concept preview website for Strickland HVAC Company Inc, Savannah, GA.
            Business details shown, including the 5.0 Google rating from 82 reviews and 24-hour
            opening, come from the public listing and should be confirmed before launch.
          </p>
          <p>
            Submitting the request form prepares a text message. It does not book an appointment.
            Service is only arranged once Strickland confirms timing and scope with you directly by
            phone or text.
          </p>
          <p>
            Any pricing, estimates, or scope of work are agreed with Strickland directly before work
            begins. Nothing on this page is a quote or a guarantee of availability at a particular
            time.
          </p>
          <p>
            The Georgia license number shown in the footer is a placeholder to be completed by the
            business before this site goes live.
          </p>
        </div>
      </div>
    </>
  );
};
