import React from 'react';
import { Box } from '@mui/material';
import BetsTableWrapper from './style';
import CustomTabs from '../../Common_UI/CustomTabs/CustomTabs';
import BetTabContent from './components/BetTabContent';

const linkBetsTab = [
  { label: 'Bets', href: '/' },
  { label: 'My Bets', href: '/' },
  { label: 'High Rollers', href: '/' },
  { label: 'Weekly Race', href: '/' },
];
const linkBetsTabPanel = [
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
  { content: <BetTabContent /> },
];

const BetsTableSection = () => {
  console.log();

  return (
    <BetsTableWrapper className="bets-table-wrapper">
      <Box className="bets-table-section">
        <Box className="bets-table-wrap">
          <Box className="bets-table-box">
            <CustomTabs tabs={linkBetsTab} tabPanels={linkBetsTabPanel} defaultValue={0} useButtonTabs={false} />
          </Box>
        </Box>
      </Box>
    </BetsTableWrapper>
  );
};

export default BetsTableSection;
