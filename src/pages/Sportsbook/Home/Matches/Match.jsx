import React from 'react';
import MatchContent from './MatchContent';

const Match = ({ matchArray, filterType = '' }) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {matchArray?.map((match) => (
      <MatchContent match={match} filterType={filterType} />
    ))}
  </>
);
export default Match;
