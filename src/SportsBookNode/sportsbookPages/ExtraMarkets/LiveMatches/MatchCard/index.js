import React, { useCallback, useState } from "react";

import MatchWrap from "./MatchWrap.js";

const MatchCard = ({ Matches, Markets, liveScore = null, isTop = false }) => {
  const [openMarkets, setOpenMarkets] = useState("");

  const toggleMarkets = useCallback((marketId) => {
    setOpenMarkets(marketId);
  }, []);

  const getMatches = () => {
    const matchesArr = [];

    Matches?.length &&
      Matches.forEach((match, index) => {
        if (!match) {
          return null;
        }
        matchesArr.push(
          <MatchWrap
            isTop={isTop}
            toggleMarkets={toggleMarkets}
            openMarkets={openMarkets}
            Match={match}
            Markets={match?.matchMarkets}
            key={index}
          />
        );
      });
    return matchesArr;
  };

  const matchesArr = getMatches() || [];

  return <>{matchesArr?.length ? matchesArr : null}</>;
};

export default MatchCard;
