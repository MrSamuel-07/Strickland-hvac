import React, { useState } from 'react';
import { PhoneIcon } from './Icons';

export const Header: React.FC = () => {
  const [conceptVisible, setConceptVisible] = useState(true);

  return (
    <>
      {conceptVisible && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <p>
              <b>Concept preview.</b> Photos are placeholders until Strickland supplies real job
              photos. Details shown are the verified listing facts.
            </p>
            <button
              type="button"
              id="conceptClose"
              aria-label="Dismiss concept preview note"
              onClick={() => setConceptVisible(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="wrap head">
          <a className="brand" href="#top" aria-label="Strickland HVAC Company Inc, home">
            <span className="mono" aria-hidden="true">
              S
            </span>
            <span>
              <span className="name">Strickland</span>
              <br />
              <span className="sub">HVAC Company Inc</span>
            </span>
          </a>
          <nav className="site-nav" aria-label="Page sections">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#book">Service area</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="head-actions">
            <a className="btn btn-ghost" href="sms:+19126582585">
              Text us
            </a>
            <a className="btn btn-brass" href="tel:+19126582585">
              <PhoneIcon />
              912-658-2585
            </a>
          </div>
        </div>
      </header>
    </>
  );
};
