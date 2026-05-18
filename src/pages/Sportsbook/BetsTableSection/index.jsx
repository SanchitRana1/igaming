import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import BetsTableWrapper from './style';
import BetTabContent from './components/BetTabContent';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import useTransactions from './hooks/useTransactions';
import LuckyBets from './components/LuckyBets';
// import MyBets from './components/MyBets';

const BetsTableSection = ({ preventAutoLoad = false }) => {
  const { activeTab, linkTabs, handleTabChange } = useTransactions(preventAutoLoad);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { bets, highrollerBets, myBets } = useSelector((state) => state.sportsbook.sportsBets);
  const linkTabPanels = [
    {
      content: <BetTabContent type="latestBets" bets={bets} />,
      value: 0,
    },
    {
      content: <BetTabContent type="highrollerBets" bets={highrollerBets} />,
      value: 1,
    },
    {
      content: <LuckyBets />,
      value: 2,
    },
    {
      content: <BetTabContent type="myBets" bets={myBets} />,
      value: 3,
    },
  ];
  return (
    <BetsTableWrapper className="bets-table-wrapper">
      <Box className="bets-table-section">
        <Box className="bets-table-wrap">
          <Box className="bets-table-box">
            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={activeTab}
              onChange={handleTabChange}
              orientation={isSmallScreen ? 'horizontal' : 'horizontal'}
              useButtonTabs={false}
            />
          </Box>
        </Box>
      </Box>
    </BetsTableWrapper>
  );
};

export default BetsTableSection;
