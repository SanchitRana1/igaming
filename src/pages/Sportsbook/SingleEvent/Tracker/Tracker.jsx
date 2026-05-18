import React from 'react';
import TrackerWrapper from './style';
import MatchTracker from './index';

const Tracker = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const providerMatchId = urlParams.get('providerMatchId');
  const fromTab = urlParams.get('fromTab');
  const isOutrightPage = String(fromTab) === '2';

  if (isOutrightPage) {
    return null;
  }

  return (
    <TrackerWrapper className="tracker-wrapper">
      <MatchTracker matchId={providerMatchId} />
    </TrackerWrapper>
  );
};

export default Tracker;
