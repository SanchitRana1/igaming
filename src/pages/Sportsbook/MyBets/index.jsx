/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import BetIcon from '../../../assets/icons/Bet';
import MyBetsWrapper from './style';
import useTransactions from './hooks/useTransactions';
import { CommonWrapper } from '../../style';
import TransactionRow from './TransactionRow';
import CustomPagination from '../../../components/Common_UI/CustomPagination/CustomPagination';

const MyBetsSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const {
    activeTab,
    totalPage,
    page,
    loading,
    // renderTransactionTypeList,
    linkTabs,
    handleTabChange,
    handlePageChange,
    date,
    setDate,
  } = useTransactions();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: <TransactionRow type={tab.label} date={date} setDate={setDate} />,
        value: tab.value,
      })),
    [linkTabs, date, setDate]
  );

  // const linkTabPanels = useMemo(
  //   () =>
  //     linkTabs.map((tab) => ({
  //       content: <MyBetsGridBox />,
  //       value: tab.value,
  //     })),
  //   [linkTabs, date, setDate]
  // );

  return (
    <CommonWrapper className="common-wrapper">
      <MyBetsWrapper className="my-bets-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<BetIcon />} headingText="My Bets" />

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

          <CustomPagination count={totalPage} page={page} onChange={handlePageChange} disabled={loading} />
        </Box>
      </MyBetsWrapper>
    </CommonWrapper>
  );
};

export default MyBetsSection;
