/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, Pagination, Grid, useTheme } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '@assets/icons/Setting';
import MyBetsWrapper from './style';
import useTransactions from './hooks/useTransactions';
import CommonWrapper from '../../style';
import TransactionRow from './TransactionRow';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';

const MyBetsSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const { t } = useTranslation();
  const {
    activeTab,
    transactions,
    totalPages,
    page,
    loading,
    // renderTransactionTypeList,
    linkTabs,
    date,
    handleTabChange,
    handlePageChange,
    setDate,
  } = useTransactions();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: <TransactionRow type={tab.label} />,
        value: tab.value,
      })),
    []
  );

  return (
    <CommonWrapper className="common-wrapper">
      <MyBetsWrapper className="my-bets-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<SettingIcon />} headingText="My Bets" />

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={3}>
                  <CustomTextField
                    inputType="dateField"
                    id="start-date"
                    inputLabel={t('startDate')}
                    value={dayjs(date.startDate)}
                    maxDate={dayjs(date.endDate)}
                    onChange={(newDate) => setDate((prev) => ({ ...prev, startDate: new Date(newDate) }))}
                    disableFuture
                  />
                </Grid>

                <Grid item xs={12} sm={3}>
                  <CustomTextField
                    inputType="dateField"
                    id="end-date"
                    inputLabel={t('endDate')}
                    value={dayjs(date.endDate)}
                    minDate={dayjs(date.startDate)}
                    onChange={(newDate) => setDate((prev) => ({ ...prev, endDate: new Date(newDate) }))}
                    disableFuture
                  />
                </Grid>
              </Grid>
            </LocalizationProvider>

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

          <Box className="pagination-wrapper" sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination
              disabled={loading || !transactions.length}
              count={totalPages}
              color="primary"
              page={page}
              onChange={handlePageChange}
            />
          </Box>
        </Box>
      </MyBetsWrapper>
    </CommonWrapper>
  );
};

export default MyBetsSection;
