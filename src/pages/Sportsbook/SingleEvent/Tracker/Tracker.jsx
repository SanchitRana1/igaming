import React from 'react';

import { Box, Grid } from '@mui/material';
import TrackerWrapper from './style';
import NewTracker from './index';

// eslint-disable-next-line no-unused-vars
const Tracker = ({ matchId = '' }) => {
  const urlParams = new URLSearchParams(window.location.search);
  const providerMatchId = urlParams.get('providerMatchId');

  return (
    <TrackerWrapper className="tracker-wrapper">
      <Grid>
        <Box>
          <NewTracker matchId={providerMatchId} />
          <Box />
        </Box>
      </Grid>
    </TrackerWrapper>
  );
};

export default Tracker;
