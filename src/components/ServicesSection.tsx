import React from 'react';
import { CheckIcon } from './Icons';

interface ServicesSectionProps {
  onSelectService: (service: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section className="services sec-pad" id="services">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Services</p>
          <h2>Cooling, heating, and care for the system you have.</h2>
          <p className="lede">
            Straightforward help for Savannah homes. Call or text and describe the problem in your
            own words.
          </p>
        </div>
        <div className="svc-grid">
          <article className="svc reveal">
            <span className="num">No. 1</span>
            <h3>Cooling</h3>
            <p>
              When the house will not cool down, start with a call. Describe what changed and when
              it started.
            </p>
            <ul>
              <li>
                <CheckIcon />
                AC not cooling or blowing warm
              </li>
              <li>
                <CheckIcon />
                Weak airflow or uneven rooms
              </li>
              <li>
                <CheckIcon />
                System running non-stop
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onSelectService('AC not cooling')}
            >
              Request cooling help
            </button>
          </article>

          <article className="svc reveal">
            <span className="num">No. 2</span>
            <h3>Heating</h3>
            <p>
              Cold nights in Savannah still bite. If the heat is unreliable, get it looked at
              before it quits.
            </p>
            <ul>
              <li>
                <CheckIcon />
                Heat not starting or cutting out
              </li>
              <li>
                <CheckIcon />
                Cold spots around the house
              </li>
              <li>
                <CheckIcon />
                New noises or smells
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onSelectService('Heating problem')}
            >
              Request heating help
            </button>
          </article>

          <article className="svc reveal">
            <span className="num">No. 3</span>
            <h3>Maintenance &amp; replacement</h3>
            <p>
              Keep a good system running well, or talk through options when repair stops making
              sense.
            </p>
            <ul>
              <li>
                <CheckIcon />
                Seasonal system check
              </li>
              <li>
                <CheckIcon />
                Questions about an aging system
              </li>
              <li>
                <CheckIcon />
                Replacement conversation
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onSelectService('System check or maintenance')}
            >
              Request a check-up
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};
