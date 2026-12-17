import React from 'react';
import { FlameIcon, SnowflakeIcon, WrenchIcon } from './Icons';

interface ProblemPickerProps {
  onSelectService: (service: string) => void;
}

export const ProblemPicker: React.FC<ProblemPickerProps> = ({ onSelectService }) => {
  return (
    <section className="sec-pad">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Start here</p>
          <h2>What is your system doing?</h2>
          <p className="lede">
            Pick the closest match. It fills in the request form below, so you do not have to
            explain it twice.
          </p>
        </div>
        <div className="symptoms">
          <button
            type="button"
            className="symptom reveal"
            onClick={() => onSelectService('AC not cooling')}
          >
            <SnowflakeIcon />
            <b>The AC is not cooling</b>
            <span>Warm air, weak airflow, or the house will not reach the set temperature.</span>
            <span className="go">Start a request →</span>
          </button>
          <button
            type="button"
            className="symptom reveal"
            onClick={() => onSelectService('Heating problem')}
          >
            <FlameIcon />
            <b>The heat is not keeping up</b>
            <span>Cold rooms, short cycling, or a system that will not start.</span>
            <span className="go">Start a request →</span>
          </button>
          <button
            type="button"
            className="symptom reveal"
            onClick={() => onSelectService('System check or maintenance')}
          >
            <WrenchIcon />
            <b>It needs a check-up</b>
            <span>Seasonal maintenance, a strange noise, or a second opinion.</span>
            <span className="go">Start a request →</span>
          </button>
        </div>
      </div>
    </section>
  );
};
