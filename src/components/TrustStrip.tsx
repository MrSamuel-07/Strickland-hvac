import React from 'react';
import { ChatIcon, ClockIcon, PinIcon, StarIcon } from './Icons';

export const TrustStrip: React.FC = () => {
  return (
    <div className="strip">
      <div className="wrap">
        <div className="cell">
          <StarIcon />
          <div>
            <b>5.0 on Google</b>
            <span>Across 82 reviews</span>
          </div>
        </div>
        <div className="cell">
          <ClockIcon />
          <div>
            <b>Open 24 hours</b>
            <span>Day or night, call or text</span>
          </div>
        </div>
        <div className="cell">
          <PinIcon />
          <div>
            <b>Savannah based</b>
            <span>Serving Savannah, GA</span>
          </div>
        </div>
        <div className="cell">
          <ChatIcon />
          <div>
            <b>Call or text</b>
            <span>912-658-2585</span>
          </div>
        </div>
      </div>
    </div>
  );
};
