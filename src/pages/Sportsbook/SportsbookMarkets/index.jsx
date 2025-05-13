import React from 'react';
import { Box } from '@mui/material';
import SportsbookMarketsWrapper from './style';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import BetsTableSection from '../../../components/Common_Sections/BetsTableSection';
import MainMarketsTabContent from './components/MarketsTabContent/MainMarketsTabContent';

const linkGamesTab = [
  { label: 'Main', href: '/' },
  { label: 'Asian Lines', href: '/' },
];
const linkGamesTabPanel = [{ content: <MainMarketsTabContent /> }, { content: <MainMarketsTabContent /> }];

const SportsbookMarkets = () => {
  console.log();

  return (
    <SportsbookMarketsWrapper className="sportsbook-markets-wrapper">
      <Box className="sportsbook-markets-page-wrap">
        <Box className="sportsbook-markets-section">
          <Box className="sportsbook-markets-wrap">
            <CustomTabs tabs={linkGamesTab} tabPanels={linkGamesTabPanel} defaultValue={0} useButtonTabs={false} />

            <BetsTableSection />
          </Box>
        </Box>
      </Box>
    </SportsbookMarketsWrapper>
  );
};

export default SportsbookMarkets;
