/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useMemo } from 'react';
import { Box, useMediaQuery, Pagination, Grid, useTheme } from '@mui/material';
import { LocalizationProvider, DesktopDatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '../../assets/icons/Setting';
import TransactionWrapper from './style';
import CommonWrapper from '../style';
import DepositDetails from './components/DepositDetails';
import useTransactions from './hooks/useTransactions';
import CustomTextField from '../../components/Common_UI/CustomTextField/CustomTextField';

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
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={3}>
                  <label className="form-label text-uppercase">
                    {t('startDate')} <span className="color-red">*</span>
                  </label>
                  <DesktopDatePicker
                    id="start-date"
                    value={dayjs(date.startDate)}
                    onChange={(newDate) => setDate((prev) => ({ ...prev, startDate: new Date(newDate) }))}
                    renderInput={(params) => <input className="form-control shadow-none" {...params.inputProps} />}
                    disableFuture
                  />
                </Grid>

                <Grid item xs={12} sm={3}>
                  <label className="form-label text-uppercase">
                    {t('endDate')} <span className="color-red">*</span>
                  </label>
                  <DesktopDatePicker
                    id="end-date"
                    value={dayjs(date.endDate)}
                    onChange={(newDate) => setDate((prev) => ({ ...prev, endDate: new Date(newDate) }))}
                    renderInput={(params) => <input className="form-control shadow-none" {...params.inputProps} />}
                    disableFuture
                  />
                </Grid>

                {[5, 3, 'casino'].includes(activeTab) && (
                  <Grid item xs={12} sm={3}>
                    <label className="form-label text-uppercase">
                      {t('transactionType')} <span className="color-red">*</span>
                    </label>
                    <CustomTextField
                      inputType="selectField"
                      value={transactionType}
                      onChange={(e) => {
                        setTransactionType(e.target.value);
                      }}
                      name="transactionType"
                      options={renderTransactionTypeList}
                      // inputLabel={t('transactionType')}
                      // required
                    />
                  </Grid>
                )}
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
              disabled={userTransactionLoading || !transactions.length}
              count={totalPages}
              color="primary"
              page={page}
              onChange={handlePageChange}
            />
          </Box>
        </Box>
      </TransactionWrapper>
    </CommonWrapper>
  );
};

export default TransactionsSection;
