import React, { useMemo } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import BetsTableWrapper from './style';
import BetTabContent from './components/BetTabContent';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import useTransactions from './hooks/useTransactions';

const BetsTableSection = () => {
  const { activeTab, transactions, userTransactionLoading, linkTabs, handleTabChange } = useTransactions();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: <BetTabContent type={tab} transactions={transactions} loading={userTransactionLoading} />,
        value: tab.value,
      })),
    [linkTabs, transactions, userTransactionLoading]
  );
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
              orientation={isSmallScreen ? 'vertical' : 'horizontal'}
              useButtonTabs={false}
            />
          </Box>
        </Box>
      </Box>
    </BetsTableWrapper>
  );
};

export default BetsTableSection;
