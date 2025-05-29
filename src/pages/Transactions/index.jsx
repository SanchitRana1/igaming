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
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import TransactionWrapper from './style';
import CommonWrapper from '../style';
import DepositDetails from './components/DepositDetails';
import useTransactions from './hooks/useTransactions';
import CustomPagination from '../../components/Common_UI/CustomPagination/CustomPagination';

const TransactionsSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { t } = useTranslation();
  const {
    activeTab,
    transactions,
    totalPages,
    page,
    userTransactionLoading,
    renderTransactionTypeList,
    linkTabs,
    date,
    transactionType,
    setTransactionType,
    handleTabChange,
    handlePageChange,
    setDate,
  } = useTransactions();

  const linkTabPanels = useMemo(
    () =>
      linkTabs.map((tab) => ({
        content: <DepositDetails type={tab} transactions={transactions} loading={userTransactionLoading} />,
        value: tab.value,
      })),
    [linkTabs, transactions, userTransactionLoading]
  );

  return (
    <CommonWrapper className="common-wrapper">
      <TransactionWrapper className="profile-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Transactions" />

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid container spacing={{ lg: 1.5, us: 1 }} sx={{ justifyContent: 'flex-end', mb: 1.5 }}>
                <Grid item md={3} xs={4} us={6}>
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

                <Grid item md={3} xs={4} us={6}>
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

                <Grid item md={3} xs={4} us={12}>
                  <CustomTextField
                    inputType="selectField"
                    inputLabel={t('transactionType')}
                    name="transactionType"
                    value={transactionType}
                    onChange={(e) => {
                      setTransactionType(e.target.value);
                    }}
                    options={renderTransactionTypeList}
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
            disabled={userTransactionLoading || !transactions.length}
          />
        </Box>
      </TransactionWrapper>
    </CommonWrapper>
  );
};

export default TransactionsSection;
