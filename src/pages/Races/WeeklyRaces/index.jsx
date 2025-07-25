import React from 'react';
import { Box } from '@mui/material';
import RaceBanner from '../components/RaceBanner';
import RaceBannerData from '../components/RaceBanner/RaceBannerData';
import RaceTable from '../components/RaceTable';
import RacesWrapper from '../style';

const WeeklyRaces = () => {
  console.log();

  return (
    <RacesWrapper className="races-wrapper">
      <Box className="races-page-wrap">
        <Box className="races-section">
          <Box className="races-wrap">
            <RaceBanner customContent={<RaceBannerData amountText="$10K" titleText="Weekly Race" />} />

            <RaceTable />
          </Box>
        </Box>
      </Box>
    </RacesWrapper>
  );
};

export default WeeklyRaces;
