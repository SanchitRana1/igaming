import React from 'react';
import MatchContent from './MatchContent';

const Match = ({ matchArray, filterType = '' }) => (
  <>
    {matchArray.map((match) => (
      <MatchContent match={match} filterType={filterType} />
    ))}
  </>
);
export default Match;
