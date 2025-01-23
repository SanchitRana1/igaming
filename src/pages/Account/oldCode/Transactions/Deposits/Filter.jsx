import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CustomDialog from '../../../../components/common-ui/CustomDialog/CustomDialog';
import { CustomSelect } from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import CustomDatePicker from '../../../../components/common-ui/CustomDateTimePicker/CustomDatePicker';
import { CaretDownIcon } from '../../../../assets/icons';
import { DATE_FORMAT } from '../../../../constants';
import {
  CustomSkewMainButton,
  CustomSkewMainDarkButton,
} from '../../../../components/common-ui/CustomButtons/CustomButton';

const Filter = ({
  openFilter,
  toggleMobileFilters,
  t,
  txnFilters,
  setTxnFilters,
  getTransactionModes,
  getTransactionStatus,
  handleShowBtn,
  resetData,
}) => (
  <CustomDialog
    dialogOpen={openFilter}
    handleDialogClose={(event, reason) => {
      if (reason === 'backdropClick') {
        return;
      }
      toggleMobileFilters();
    }}
    aria-labelledby="customized-dialog-title"
  >
    <Typography variant="h1" className="dialog-title">
      Filter
    </Typography>
    <Box className="filter-box">
      <Grid container spacing={0.75}>
        <Grid item xs={12} md>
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
            inputLabel="Transaction Type"
            IconComponent={CaretDownIcon}
            name="transaction-type"
          >
            {getTransactionModes()}
          </CustomSelect>
        </Grid>
        <Grid item xs={12} md>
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
            inputLabel="Transaction Type"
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
          <Box className="btn-grp" display="flex" justifyContent="center" alignItems="center">
            <CustomSkewMainDarkButton fullWidth onClick={handleShowBtn}>
              {t('COMMON.SHOW')}
            </CustomSkewMainDarkButton>
            <CustomSkewMainButton fullWidth onClick={resetData}>
              {t('COMMON.RESET')}
            </CustomSkewMainButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  </CustomDialog>
);

export default Filter;
