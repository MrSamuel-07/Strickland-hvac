import React from 'react';

export const HowAndProof: React.FC = () => {
  return (
    <section className="sec-pad" id="how">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">How it works</p>
          <h2>Three steps, no runaround.</h2>
        </div>
        <div className="steps">
          <div className="step reveal">
            <div className="n">1</div>
            <h3>Call or text</h3>
            <p>
              Reach Strickland at{' '}
              <a href="tel:+19126582585">
                <b>912-658-2585</b>
              </a>
              , any hour. The listing shows open 24 hours, so a late-night problem does not have to
              wait for morning.
            </p>
          </div>
          <div className="step reveal">
            <div className="n">2</div>
            <h3>Describe the problem</h3>
            <p>
              What the system is doing, when it started, and your Savannah ZIP code. The form below
              packages it into one text for you.
            </p>
          </div>
          <div className="step reveal">
            <div className="n">3</div>
            <h3>Agree the next step</h3>
            <p>
              Strickland confirms timing and what happens next directly with you, before any work
              begins.
            </p>
          </div>
        </div>

        <div className="proof reveal">
          <div>
            <p className="eyebrow">The record so far</p>
            <h2>Rated 5.0 by Savannah customers.</h2>
            <p className="lede">
              That is the full count from the Google listing: 82 reviews, averaging a perfect 5.0.
              No cherry-picked quotes here. Check the listing and read them yourself.
            </p>
          </div>
          <div className="counts">
            <div className="count">
              <div className="v">5.0</div>
              <div className="k">Google rating</div>
            </div>
            <div className="count">
              <div className="v">82</div>
              <div className="k">Google reviews</div>
            </div>
            <div className="count">
              <div className="v">24h</div>
              <div className="k">Open, per the listing</div>
            </div>
            <div className="count">
              <div className="v">SAV</div>
              <div className="k">Savannah, Georgia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
