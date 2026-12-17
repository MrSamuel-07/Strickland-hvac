import React from 'react';
import { CopyButton } from './CopyButton';
import { ClockIcon, PhoneIcon, PinIcon, StarIcon } from './Icons';

export const Hero: React.FC = () => {
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Savannah, Georgia</p>
          <h1>
            Heating &amp; cooling, handled <em>the Savannah way.</em>
          </h1>
          <p className="lede">
            Strickland HVAC Company Inc serves Savannah homes around the clock. Tell us what your
            system is doing, and we will take it from there.
          </p>
          <div className="trustline">
            <span className="pill">
              <StarIcon />
              5.0 <span className="dim">· 82 Google reviews</span>
            </span>
            <span className="pill">
              <ClockIcon />
              Open 24 hours
            </span>
            <span className="pill">
              <PinIcon />
              Savannah, GA
            </span>
          </div>
          <div className="hero-cta">
            <a className="btn btn-navy" href="tel:+19126582585">
              <PhoneIcon />
              Call now
            </a>
            <a className="btn btn-ghost" href="#book">
              Request service
            </a>
          </div>
          <div className="copyrow">
            <span>Prefer to save the number?</span>
            <a href="tel:+19126582585">912-658-2585</a>
            <CopyButton text="912-658-2585" />
          </div>
        </div>

        <div className="arch">
          <div
            className="arch-frame"
            role="img"
            aria-label="Photo placeholder for a Strickland HVAC technician at work in Savannah"
          >
            <span className="ring" aria-hidden="true">
              S
            </span>
            <span className="ph-t">Photo placeholder</span>
            <span className="ph-s">A real Strickland technician or truck photo belongs here.</span>
          </div>
          <div className="arch-badge">
            <div>
              <div className="big">5.0</div>
              <div className="stars" aria-hidden="true">
                ★★★★★
              </div>
              <div className="cap">82 Google reviews</div>
            </div>
            <div className="div" aria-hidden="true" />
            <div className="hrs">
              Open 24 hours<span>Call or text anytime</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
