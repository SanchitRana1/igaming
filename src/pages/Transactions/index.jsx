import React from 'react';
import './transactions.scss';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import DepositDetails from './components/DepositDetails';
import WithdrawDetails from './components/WithdrawDetails';

const linkTabs = [
  { label: 'Deposit', href: '/deposit' },
  { label: 'Withdraw', href: '/withdraw' },
];

const linkTabPanels = [{ content: <DepositDetails /> }, { content: <WithdrawDetails /> }];

const TransactionsSection = () => {
  const isSmallScreen = useMediaQuery('(max-width: 900px)');

  return (
    <Box className="account-section">
      <Box className="account-wrap">
        <CustomTabs
          tabs={linkTabs}
          tabPanels={linkTabPanels}
          defaultValue={0}
          useButtonTabs={false}
          variant="fullWidth"
          orientation={isSmallScreen ? 'vertical' : 'horizontal'}
        />
      </Box>
    </Box>
  );
};

export default TransactionsSection;
