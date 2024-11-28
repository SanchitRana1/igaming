import React from "react";

import LiveOtherMarket from "./LiveOtherMarket";

const LiveMatchMarket = ({
  toggleMarkets,
  openMarkets,
  matchFixId,
  Markets,
  participantOne,
  participantTwo,
  Match,
  participantScore
}) => {
  const handleCardOpen = () => {
    if (openMarkets === matchFixId) {
      toggleMarkets("");
      return;
    }
    toggleMarkets(matchFixId);
  };

  return (
    <LiveOtherMarket Match={Match} handleCardOpen={handleCardOpen} />
  );
};

export default LiveMatchMarket;
