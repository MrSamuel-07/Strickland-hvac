import React, { useEffect, useRef, useState } from 'react';
import { copyToClipboard } from './CopyButton';
import { ChatIcon, ClockIcon, PhoneIcon, PinIcon, StarIcon } from './Icons';

const SERVICE_OPTIONS = [
  { value: 'AC not cooling', label: 'AC not cooling' },
  { value: 'Heating problem', label: 'Heating problem' },
  { value: 'System check or maintenance', label: 'Check-up / maintenance' },
  { value: 'Replacement question', label: 'Replacement question' },
  { value: 'Something else', label: 'Something else' },
];

interface BookingSectionProps {
  selectedService: string;
  onChangeService: (service: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  onFormFocusChange: (focused: boolean) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onChangeService,
  nameInputRef,
  onFormFocusChange,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<{
    service?: boolean;
    name?: boolean;
    phone?: boolean;
    zip?: boolean;
    consent?: boolean;
  }>({});

  const [preparedBody, setPreparedBody] = useState<string | null>(null);
  const [copiedRequest, setCopiedRequest] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const firstChipRef = useRef<HTMLButtonElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const zipInputRef = useRef<HTMLInputElement | null>(null);
  const consentInputRef = useRef<HTMLInputElement | null>(null);
  const preparedRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (selectedService) {
      setErrors((prev) => ({ ...prev, service: false }));
    }
  }, [selectedService]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedZip = zip.trim();
    let digits = phone.replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '1') {
      digits = digits.slice(1);
    }

    const badService = !selectedService;
    const badName = trimmedName.length < 2;
    const badPhone = digits.length !== 10;
    const badZip = !/^\d{5}$/.test(trimmedZip);
    const badConsent = !consent;

    setErrors({
      service: badService,
      name: badName,
      phone: badPhone,
      zip: badZip,
      consent: badConsent,
    });

    if (badService || badName || badPhone || badZip || badConsent) {
      if (badService) firstChipRef.current?.focus();
      else if (badName) nameInputRef.current?.focus();
      else if (badPhone) phoneInputRef.current?.focus();
      else if (badZip) zipInputRef.current?.focus();
      else if (badConsent) consentInputRef.current?.focus();
      return;
    }

    const lines = [
      `Hi Strickland HVAC, this is ${trimmedName}.`,
      `I need help with: ${selectedService}.`,
      `ZIP: ${trimmedZip}`,
      `Callback number: ${phone.trim()}`,
    ];
    if (when.trim()) lines.push(`Preferred time: ${when.trim()}`);
    if (notes.trim()) lines.push(`Details: ${notes.trim()}`);

    const body = lines.join('\n');
    setPreparedBody(body);

    window.setTimeout(() => {
      preparedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 20);

    const smsLink = document.createElement('a');
    smsLink.href = `sms:+19126582585?&body=${encodeURIComponent(body)}`;
    document.body.appendChild(smsLink);
    smsLink.click();
    document.body.removeChild(smsLink);
  };

  const handleCopyRequest = () => {
    if (!preparedBody) return;
    void copyToClipboard(preparedBody).then(() => {
      setCopiedRequest(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedRequest(false), 2000);
    });
  };

  return (
    <section className="book sec-pad" id="book">
      <div className="wrap book-grid">
        <div className="book-side reveal">
          <p className="eyebrow">Request service</p>
          <h2>Serving Savannah, Georgia.</h2>
          <p className="lede">
            The form builds a ready-to-send text to Strickland. You review it in your messages app
            and tap send. Nothing is submitted behind your back.
          </p>
          <span className="area-chip">
            <PinIcon />
            Savannah, GA
          </span>
          <ul>
            <li>
              <ClockIcon />
              <span>
                <b>Open 24 hours.</b> Send the text whenever the problem shows up.
              </span>
            </li>
            <li>
              <StarIcon />
              <span>
                <b>5.0 from 82 Google reviews.</b> The rating travels with the name.
              </span>
            </li>
            <li>
              <PhoneIcon />
              <span>
                <b>Rather talk?</b> Call{' '}
                <a href="tel:+19126582585">
                  <b>912-658-2585</b>
                </a>{' '}
                instead.
              </span>
            </li>
          </ul>
        </div>

        <form
          id="requestForm"
          className="request-form"
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          onFocusCapture={() => onFormFocusChange(true)}
          onBlurCapture={() => {
            window.setTimeout(() => {
              const stillFocused = Boolean(
                formRef.current && formRef.current.contains(document.activeElement)
              );
              onFormFocusChange(stillFocused);
            }, 60);
          }}
        >
          <h3>Text Strickland your request</h3>
          <p className="sub">
            Four quick fields. The button opens your messages app with everything filled in.
          </p>

          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips" id="serviceChips">
              {SERVICE_OPTIONS.map((option, idx) => (
                <button
                  key={option.value}
                  ref={idx === 0 ? firstChipRef : undefined}
                  type="button"
                  className="chip"
                  data-value={option.value}
                  aria-pressed={selectedService === option.value ? 'true' : 'false'}
                  onClick={() => {
                    onChangeService(option.value);
                    setErrors((prev) => ({ ...prev, service: false }));
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className={`error${errors.service ? ' show' : ''}`} id="err-service">
              Pick the closest match so Strickland knows what to expect.
            </p>
          </fieldset>

          <div className="fields">
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input
                ref={nameInputRef}
                type="text"
                id="f-name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Jordan Lee"
                value={name}
                aria-invalid={errors.name ? 'true' : 'false'}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: false }));
                }}
              />
              <p className={`error${errors.name ? ' show' : ''}`} id="err-name">
                Please add your name.
              </p>
            </div>

            <div className="field">
              <label htmlFor="f-phone">Your phone</label>
              <input
                ref={phoneInputRef}
                type="tel"
                id="f-phone"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(912) 555-0100"
                value={phone}
                aria-invalid={errors.phone ? 'true' : 'false'}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: false }));
                }}
              />
              <p className={`error${errors.phone ? ' show' : ''}`} id="err-phone">
                Please add a valid 10-digit phone number.
              </p>
            </div>

            <div className="field">
              <label htmlFor="f-zip">ZIP code</label>
              <input
                ref={zipInputRef}
                type="text"
                id="f-zip"
                name="zip"
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={5}
                placeholder="31401"
                value={zip}
                aria-invalid={errors.zip ? 'true' : 'false'}
                onChange={(e) => {
                  setZip(e.target.value);
                  setErrors((prev) => ({ ...prev, zip: false }));
                }}
              />
              <p className={`error${errors.zip ? ' show' : ''}`} id="err-zip">
                Please add your 5-digit ZIP code.
              </p>
            </div>

            <div className="field">
              <label htmlFor="f-when">
                When suits you? <span className="hint">(optional)</span>
              </label>
              <input
                type="text"
                id="f-when"
                name="when"
                placeholder="e.g. Today, after 4pm"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
              />
            </div>

            <div className="field full">
              <label htmlFor="f-notes">
                Anything else? <span className="hint">(optional)</span>
              </label>
              <textarea
                id="f-notes"
                name="notes"
                placeholder="What the system is doing, when it started, gate or pet notes…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <label className="consent" htmlFor="f-consent">
            <input
              ref={consentInputRef}
              type="checkbox"
              id="f-consent"
              aria-label="I agree that Strickland HVAC Company Inc may text or call me about this request"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                setErrors((prev) => ({ ...prev, consent: false }));
              }}
            />
            <span>
              I agree that Strickland HVAC Company Inc may text or call me about this request at
              the number above. Message and data rates may apply. Reply STOP to opt out.
            </span>
          </label>
          <p className={`error consent-error${errors.consent ? ' show' : ''}`} id="err-consent">
            Please tick the consent box so Strickland can reply by text or call.
          </p>

          <button type="submit" className="btn btn-brass">
            <ChatIcon />
            Prepare my text to 912-658-2585
          </button>
          <p className="form-note">Opens your messages app. You press send, so you stay in control.</p>

          <div
            ref={preparedRef}
            className={`prepared${preparedBody ? ' show' : ''}`}
            id="prepared"
            aria-live="polite"
          >
            <b>Your request is ready.</b>
            <p className="prepared-sub">
              If your messages app did not open, copy this and text it to 912-658-2585, or just
              call.
            </p>
            <pre id="preparedText">{preparedBody ?? ''}</pre>
            <div className="row">
              <button
                type="button"
                className="btn btn-navy"
                id="copyRequest"
                onClick={handleCopyRequest}
              >
                {copiedRequest ? 'Copied' : 'Copy request'}
              </button>
              <a className="btn btn-ghost" href="tel:+19126582585">
                Call instead
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
