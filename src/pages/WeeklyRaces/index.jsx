import React from 'react';
import { Box } from '@mui/material';
import WeeklyRaceBanner from './components/WeeklyRaceBanner';
import WeeklyRaceTable from './components/WeeklyRaceTable';
import WeeklyRacesWrapper from './style';

const MonthlyRaces = () => {
  console.log();

  return (
    <WeeklyRacesWrapper className="weekly-races-wrapper">
      <Box className="weekly-races-page-wrap">
        <Box className="weekly-races-section">
          <Box className="weekly-races-wrap">
            <WeeklyRaceBanner />

            <WeeklyRaceTable />
          </Box>
        </Box>
      </Box>
    </WeeklyRacesWrapper>
  );
};

export default MonthlyRaces;
