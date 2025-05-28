/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, Grid, useTheme } from '@mui/material';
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
import CustomPagination from '../../../components/Common_UI/CustomPagination/CustomPagination';

const MyBetsSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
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
              <Grid container spacing={{ lg: 1.5, us: 1 }} sx={{ justifyContent: 'flex-end', mb: 1.5 }}>
                <Grid item md={3} xs={6} us={6}>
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

                <Grid item md={3} xs={6} us={6}>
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

          <CustomPagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            disabled={loading || !transactions.length}
          />
        </Box>
      </MyBetsWrapper>
    </CommonWrapper>
  );
};

export default MyBetsSection;
