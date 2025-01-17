import React from 'react';
import { Card } from '@mui/material';
import SportsbookCardWrapper from '../../../../components/UI-kit/SportsbookCard/style';
import MatchContent from './MatchContent';

const Match = ({ match, filterType = '' }) => (
  <SportsbookCardWrapper>
    <Card>
      <MatchContent match={match} filterType={filterType} />
    </Card>
  </SportsbookCardWrapper>
);
export default Match;
