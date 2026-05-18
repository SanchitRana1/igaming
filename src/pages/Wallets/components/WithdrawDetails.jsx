/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import { useTranslation } from 'react-i18next';
import useWithdraw from '../hooks/useWithdraw';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import { CommonWrapper, TransactionWrapper } from '../../style';
import InnerTabsWrapper from './style';

const Withdraw = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { activeTab, linkTabs, handleTabChange } = useWithdraw();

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
            {/* <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Transactions" /> */}

            <AccountContentCard title={t('Withdraw')}>
              <InnerTabsWrapper className="inner-tabs-wrapper">
                <CustomTabs
                  tabs={linkTabs}
                  tabPanels={linkTabPanels}
                  defaultValue={activeTab}
                  onChange={handleTabChange}
                  useButtonTabs={false}
                  orientation={isSmallScreen ? 'horizontal' : 'horizontal'}
                  className="inner-tabs-box"
                />
              </InnerTabsWrapper>
            </AccountContentCard>
          </Box>
        </Box>
      </TransactionWrapper>
    </CommonWrapper>
  );
};

export default Withdraw;
