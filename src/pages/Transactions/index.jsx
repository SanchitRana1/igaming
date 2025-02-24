import React from 'react';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '../../assets/icons/Setting';
import TransactionWrapper from './style';
import CommonWrapper from '../style';
import DepositDetails from './components/DepositDetails';
import WithdrawalDetails from './components/WithdrawDetails';

const linkTabs = [
  { label: 'Deposit', href: '/deposit' },
  { label: 'Withdraw', href: '/withdraw' },
];

const linkTabPanels = [{ content: <DepositDetails /> }, { content: <WithdrawalDetails /> }];

const TransactionsSection = () => {
  const isSmallScreen = useMediaQuery('(max-width: 900px)');

  return (
    <CommonWrapper className="common-wrapper">
      <TransactionWrapper className="profile-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Transactions" />

            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={0}
              useButtonTabs={false}
              orientation={isSmallScreen ? 'horizontal' : 'vertical'}
              className="account-tabs-wrapper"
            />
          </Box>
        </Box>
      </TransactionWrapper>
    </CommonWrapper>
  );
};

export default TransactionsSection;
