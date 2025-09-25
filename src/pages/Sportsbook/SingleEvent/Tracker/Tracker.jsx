import React from 'react';
import TrackerWrapper from './style';
import MatchTracker from './index';

const Tracker = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const providerMatchId = urlParams.get('providerMatchId');

  return (
    <TrackerWrapper className="tracker-wrapper">
      <MatchTracker matchId={providerMatchId} />
    </TrackerWrapper>
  );
};

export default Tracker;
