import React, { useState } from 'react';
import { PlusIcon } from './Icons';

interface FaqItemData {
  question: string;
  answer: React.ReactNode;
}

const FAQ_ITEMS: FaqItemData[] = [
  {
    question: 'Are you really open 24 hours?',
    answer: (
      <>
        The Google listing for Strickland HVAC Company Inc shows open 24 hours. Call or text{' '}
        <a href="tel:+19126582585">
          <b>912-658-2585</b>
        </a>{' '}
        whenever the problem shows up, and Strickland will confirm the next step with you directly.
      </>
    ),
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'Savannah, Georgia. If you are just outside the city, include your ZIP code in the request text and ask. Strickland will tell you plainly whether they can help.',
  },
  {
    question: 'How does the request form work?',
    answer:
      'It does not submit anything to a server. It writes a text message with your name, phone, ZIP, and the problem, then opens your messages app addressed to 912-658-2585. You review it and tap send. If the app does not open, you can copy the same text and send it yourself, or call.',
  },
  {
    question: 'What should I have ready when I call?',
    answer:
      'Your ZIP code, what the system is doing, and when it started. If you know the age of the system or when it was last serviced, that helps too, but it is not required to start the conversation.',
  },
  {
    question: 'Where can I read the reviews?',
    answer:
      "Search Google for Strickland HVAC Company Inc in Savannah. The listing shows a 5.0 rating across 82 reviews. This page shows the count only, so what you read there is the customers' own words.",
  },
];

export const FaqSection: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className="sec-pad" id="faq">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Questions</p>
          <h2>Before you call.</h2>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = Boolean(openIndices[idx]);
            return (
              <div key={item.question} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen ? 'true' : 'false'}
                  onClick={() => toggleIndex(idx)}
                >
                  {item.question}
                  <span className="ic">
                    <PlusIcon />
                  </span>
                </button>
                <div className="faq-a">
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
