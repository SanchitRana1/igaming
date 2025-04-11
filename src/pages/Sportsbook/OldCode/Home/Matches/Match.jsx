import React from 'react';
import { Card } from '@mui/material';
import MatchContent from './MatchContent';

const Match = ({ match, filterType = '' }) => (
  <Card>
    <MatchContent match={match} filterType={filterType} />
  </Card>
);
export default Match;
