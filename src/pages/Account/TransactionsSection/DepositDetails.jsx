import React from 'react';
import './TransactionsSectionStyle.scss';
import { Stack } from '@mui/material';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';

const DepositDetails = () => {
  console.log();
  return (
    <Stack spacing={2.5}>
      <AccountContentCard
        title="Deposit"
      >
        <p>Card content goes here.</p>
      </AccountContentCard>
    </Stack>
  );
};

export default DepositDetails;
