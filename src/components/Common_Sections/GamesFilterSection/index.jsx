import React from 'react';
import { Box } from '@mui/material';
import GamesFilterWrapper from './style';
import ProvidersFilter from './components/ProvidersFilter';
import PopularFilter from './components/PopularFilter';

const GamesFilterSection = () => {
  console.log();

  return (
    <GamesFilterWrapper className="games-filter-wrapper">
      <Box className="games-filter-section">
        <Box className="games-filter-wrap">
          <Box className="games-filter-box">
            <ProvidersFilter />
            <PopularFilter />
          </Box>
        </Box>
      </Box>
    </GamesFilterWrapper>
  );
};

export default GamesFilterSection;
