import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import BetsTableWrapper from './style';
import BetTabContent from './components/BetTabContent';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import useTransactions from './hooks/useTransactions';
import HighRollerBets from './components/HighRollerBets';
import LuckyBets from './components/LuckyBets';
import MyBets from './components/MyBets';

const BetsTableSection = () => {
  const { activeTab, linkTabs, handleTabChange } = useTransactions();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const linkTabPanels = [
    {
      content: <BetTabContent />,
      value: 0,
    },
    {
      content: <HighRollerBets />,
      value: 1,
    },
    {
      content: <LuckyBets />,
      value: 2,
    },
    {
      content: <MyBets isClickable />,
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
