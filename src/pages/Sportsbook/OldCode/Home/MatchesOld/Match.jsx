import React from 'react';
import { Box } from '@mui/material';
import MatchDetail from './MatchDetail';
import Markets from './Markets';

const Match = ({ match, i18n }) => (
  <Box className="sportsbook-list-box" key={match?.matchId}>
    <MatchDetail i18n={i18n} matchDate={match.matchDate} teams={match.teams} />
    <Box className="odds-wrap">
      <Markets markets={match?.matchMarkets} />
    </Box>
  </Box>
);

export default Match;
