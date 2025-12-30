import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Bet from './Bet';

const Bets = ({ tabValue = 0, isCombo = false, boxRef }) => {
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const recentBets = useSelector((state) => state.sportsbook.betslip.recentBets);
  const betsCount = useRef(0);
  const betsValue = bets && bets.length > 0 ? bets : recentBets || [];
  const usingRecent = !(bets && bets.length > 0) && recentBets && recentBets.length > 0;

  useEffect(() => {
    const currentLen = betsValue?.length || 0;
    if (currentLen > betsCount.current) {
      const lastChildElement = boxRef?.current?.lastElementChild;
      lastChildElement?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    betsCount.current = currentLen;
  }, [betsValue?.length, boxRef]);

  if (!betsValue || betsValue.length === 0) return null;

  return (
    <div ref={boxRef}>
      {betsValue.map((bet, index) => (
        <Bet
          key={`${bet?.matchId}${bet?.outcomeId || index}`}
          outcome={bet}
          tabValue={tabValue}
          isCombo={isCombo}
          outcomeIndex={index}
          isRecent={usingRecent}
        />
      ))}
    </div>
  );
};

export default Bets;
