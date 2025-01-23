/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useCallback } from 'react';
import { Box, Grid, MenuItem, Pagination, Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ProfileWrapper } from '../../style';
import { ActivityWrapper } from '../style';
import { CustomSelect } from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import { CaretDownIcon, FilterIcon } from '../../../../assets/icons';
import CustomDatePicker from '../../../../components/common-ui/CustomDateTimePicker/CustomDatePicker';
import {
  CustomMainDarkButton,
  CustomSkewMainButton,
  CustomSkewMainDarkButton,
} from '../../../../components/common-ui/CustomButtons/CustomButton';
import TransactionTable from './TransactionTable';
import NoDataFound from '../../../../components/common-ui/NoDataFound';
import {
  DATE_FORMAT,
  FILTER_TRANSACTION_MODES_UNDER_PAYMENTS,
  FILTER_TRANSACTION_STATUS_UNDER_PAYMENTS,
} from '../../../../constants';
import useTransaction from './useTransaction';
import CustomTableWrapper from '../../../../components/common-ui/CustomTable/style';
import TransactionLoader from '../../../../components/UI-kit/TransactionLoader';
import Filter from './Filter';

const Withdrawals = () => {
  const { t } = useTranslation();
  const {
    transactions,
    pageCount,
    loading,
    page,
    txnFilters,
    openFilter,
    isDesktop,
    handleShowBtn,
    handlePageChange,
    resetData,
    setTxnFilters,
    toggleMobileFilters,
  } = useTransaction(t);

  const getTransactionModes = useCallback(() => {
    const types = [];
    Object.keys(FILTER_TRANSACTION_MODES_UNDER_PAYMENTS).forEach((key) => {
      types.push(
        <MenuItem key={key} value={key}>
          {t(FILTER_TRANSACTION_MODES_UNDER_PAYMENTS[key])}
        </MenuItem>
      );
    });
    return types;
  }, [t]);

  const getTransactionStatus = useCallback(() => {
    const types = [];
    Object.keys(FILTER_TRANSACTION_STATUS_UNDER_PAYMENTS).forEach((key) => {
      types.push(
        <MenuItem key={key} value={key}>
          {t(FILTER_TRANSACTION_STATUS_UNDER_PAYMENTS[key])}
        </MenuItem>
      );
    });
    return types;
  }, [t]);

  return (
    <ProfileWrapper>
      <ActivityWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            {t('TRANSACTION.WITHDRAWALS')}
          </Typography>
          <Box className="btn-box">
            {isDesktop ? null : (
              <CustomMainDarkButton startIcon={<FilterIcon />} onClick={() => toggleMobileFilters()}>
                Filter
              </CustomMainDarkButton>
            )}
          </Box>
          {!isDesktop ? (
            <Filter
              openFilter={openFilter}
              toggleMobileFilters={toggleMobileFilters}
              t={t}
              txnFilters={txnFilters}
              setTxnFilters={setTxnFilters}
              getTransactionModes={getTransactionModes}
              getTransactionStatus={getTransactionStatus}
              handleShowBtn={handleShowBtn}
              resetData={resetData}
            />
          ) : null}
        </Box>

        {isDesktop ? (
          <Box className="filter-box">
            <Grid container spacing={1.5}>
              <Grid item xs={12} lg={6} md>
                <CustomSelect
                  fullWidth
                  label={t('TRANSACTION.TRANSACTION_MODE')}
                  value={txnFilters.paymentGateway}
                  onChange={(e) => {
                    setTxnFilters((current) => ({
                      ...current,
                      paymentGateway: e.target.value,
                    }));
                  }}
                  displayEmpty
                  inputLabel={t('TRANSACTION.TRANSACTION_TYPE')}
                  IconComponent={CaretDownIcon}
                  name="transaction-type"
                >
                  {getTransactionModes()}
                </CustomSelect>
              </Grid>
              <Grid item xs={12} lg={6} md>
                <CustomSelect
                  fullWidth
                  label={t('TRANSACTION.STATUS')}
                  value={txnFilters.status}
                  onChange={(e) => {
                    setTxnFilters((current) => ({
                      ...current,
                      status: e.target.value,
                    }));
                  }}
                  displayEmpty
                  inputLabel={t('TRANSACTION.STATUS')}
                  IconComponent={CaretDownIcon}
                  name="transaction-type"
                >
                  {getTransactionStatus()}
                </CustomSelect>
              </Grid>

              <Grid item xs={6} md>
                <CustomDatePicker
                  label={t('TRANSACTION.START_DATE')}
                  disableFuture
                  inputFormat={DATE_FORMAT}
                  value={txnFilters.startDate}
                  maxDate={txnFilters.endDate || null}
                  onChange={(startDate) => {
                    setTxnFilters((current) => ({
                      ...current,
                      startDate,
                    }));
                  }}
                />
              </Grid>

              <Grid item xs={6} md>
                <CustomDatePicker
                  label={t('TRANSACTION.END_DATE')}
                  inputFormat={DATE_FORMAT}
                  disableFuture
                  value={txnFilters.endDate}
                  minDate={txnFilters.startDate || null}
                  onChange={(endDate) => {
                    setTxnFilters((current) => ({
                      ...current,
                      endDate,
                    }));
                  }}
                />
              </Grid>

              <Grid item xs={12} md lg>
                <Box className="btn-grp">
                  <CustomSkewMainDarkButton onClick={handleShowBtn}>{t('COMMON.SHOW')}</CustomSkewMainDarkButton>
                  <CustomSkewMainButton onClick={resetData}>{t('COMMON.RESET')}</CustomSkewMainButton>
                </Box>
              </Grid>
            </Grid>
          </Box>
        ) : null}

        <CustomTableWrapper component={Paper}>
          {loading ? (
            <TransactionLoader />
          ) : transactions.length ? (
            <TransactionTable transactions={transactions} t={t} />
          ) : (
            <NoDataFound tKey="TRANSACTION.TRANSACTION_NOT_FOUND" />
          )}
          <Box justifyContent="center" alignItems="center" textAlign="center">
            <Pagination
              disabled={loading || !transactions.length}
              count={pageCount}
              color="primary"
              page={page}
              onChange={handlePageChange}
            />
          </Box>
        </CustomTableWrapper>
      </ActivityWrapper>
    </ProfileWrapper>
  );
};

export default Withdrawals;
