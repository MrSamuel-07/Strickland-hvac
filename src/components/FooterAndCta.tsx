import React from 'react';
import { CopyButton } from './CopyButton';
import { ModalId } from './LegalModals';

interface FooterAndCtaProps {
  onOpenModal: (id: ModalId, triggerEl: HTMLButtonElement) => void;
}

export const FooterAndCta: React.FC<FooterAndCtaProps> = ({ onOpenModal }) => {
  const year = new Date().getFullYear();

  return (
    <>
      <section className="final sec-pad">
        <div className="wrap">
          <p className="eyebrow">Savannah · Open 24 hours</p>
          <h2>
            Too hot, too cold, <em>or just not right?</em>
          </h2>
          <p className="lede">
            One call or text starts it. Strickland HVAC Company Inc, rated 5.0 from 82 Google
            reviews.
          </p>
          <div className="hero-cta">
            <a className="btn btn-brass" href="tel:+19126582585">
              Call 912-658-2585
            </a>
            <a className="btn btn-ghost" href="#book">
              Request service
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div className="foot">
            <div>
              <div className="name">Strickland HVAC Company Inc</div>
              <p className="foot-desc">
                Heating and cooling for Savannah, Georgia. Rated 5.0 from 82 Google reviews. Open
                24 hours.
              </p>
              <p className="foot-ig">Instagram: @stricklandhvaccompany</p>
            </div>
            <div>
              <h4>Contact</h4>
              <a className="foot-phone" href="tel:+19126582585">
                912-658-2585
              </a>
              <br />
              <CopyButton text="912-658-2585" />
              <ul className="foot-contact-links">
                <li>
                  <a href="sms:+19126582585">Send a text</a>
                </li>
                <li>
                  <a href="#book">Request service</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Service area &amp; hours</h4>
              <ul>
                <li>Savannah, GA</li>
                <li>Open 24 hours</li>
                <li>Georgia license no.: [to be added]</li>
              </ul>
            </div>
          </div>
          <div className="foot-base">
            <span>
              © <span id="year">{year}</span> Strickland HVAC Company Inc. Concept preview site.
            </span>
            <span className="links">
              <button
                type="button"
                onClick={(e) => onOpenModal('privacyModal', e.currentTarget)}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={(e) => onOpenModal('termsModal', e.currentTarget)}
              >
                Terms &amp; Conditions
              </button>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
