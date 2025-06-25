/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '@assets/icons/Setting';
import TransactionWrapper from './style';
import CommonWrapper from '../style';
import useWallets from './hooks/useWallets';

const Index = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { activeTab, linkTabs, handleTabChange } = useWallets();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: tab.content,
        value: tab.value,
      })),
    [linkTabs]
  );

  return (
    <CommonWrapper className="common-wrapper">
      <TransactionWrapper className="profile-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Wallets" />

            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={activeTab}
              onChange={handleTabChange}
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

export default Index;
