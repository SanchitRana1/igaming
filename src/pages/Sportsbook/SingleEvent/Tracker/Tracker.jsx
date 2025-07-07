import React from 'react';
import TrackerWrapper from './style';
import MatchTracker from './index';

// eslint-disable-next-line no-unused-vars
const Tracker = ({ matchId = '' }) => {
  const urlParams = new URLSearchParams(window.location.search);
  const providerMatchId = urlParams.get('providerMatchId');

  return (
    <TrackerWrapper className="tracker-wrapper">
      <MatchTracker matchId={providerMatchId} />
    </TrackerWrapper>
  );
};

export default Tracker;
