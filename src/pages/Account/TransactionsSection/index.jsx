import React from 'react';
import './TransactionsSectionStyle.scss';
import '../AccountStyle.scss';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import DepositDetails from './DepositDetails';
import WithdrawDetails from './WithdrawDetails';

const linkTabs = [
  { label: 'Deposit', href: '/deposit' },
  { label: 'Withdraw', href: '/withdraw' },
];

const linkTabPanels = [
  { content: <DepositDetails /> },
  { content: <WithdrawDetails /> },
];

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
          orientation={isSmallScreen ? 'horizontal' : 'vertical'}
        />
      </Box>
    </Box>
  );
};

export default TransactionsSection;
