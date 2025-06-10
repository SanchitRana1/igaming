import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Bet from './Bet';

const Bets = ({ tabValue = 0, isCombo = false, boxRef }) => {
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const betsCount = useRef(0);

  useEffect(() => {
    if (bets.length > betsCount.current) {
      const lastChildElement = boxRef.current?.lastElementChild;
      lastChildElement?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    betsCount.current = bets.length;
  }, [bets.length, boxRef]);

  return bets.length ? (
    <div ref={boxRef}>
      {bets.map((bet, index) => (
        <Bet
          key={`${bet?.matchId}${bet?.outcomeId}`}
          outcome={bet}
          tabValue={tabValue}
          isCombo={isCombo}
          outcomeIndex={index}
        />
      ))}
    </div>
  ) : null;
};

export default Bets;
