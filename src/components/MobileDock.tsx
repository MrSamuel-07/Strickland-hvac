import React from 'react';
import { CalendarIcon, ChatIcon, PhoneIcon } from './Icons';

interface MobileDockProps {
  visible: boolean;
}

export const MobileDock: React.FC<MobileDockProps> = ({ visible }) => {
  return (
    <nav className={`dock${visible ? ' show' : ''}`} id="dock" aria-label="Quick contact">
      <a
        className="primary"
        href="tel:+19126582585"
        aria-label="Call Strickland HVAC at 912-658-2585"
      >
        <PhoneIcon />
      </a>
      <a href="sms:+19126582585" aria-label="Text Strickland HVAC at 912-658-2585">
        <ChatIcon />
      </a>
      <a href="#book" aria-label="Book service, go to the request form">
        <CalendarIcon />
      </a>
    </nav>
  );
};
