import React, { useEffect } from 'react';
import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { useFormikContext, Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';

import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
// import AlertIcon from '../../../../../assets/icons/Alert';

import { CommonStyleWrapper, WithdrawWrapper } from './style';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';
import { withdrawValidationSchema } from '../../schema';
import ErrorComponent from '../../../../Common_UI/ErrorComponent/ErrorComponent';
import { getTransactionLimitStart } from '../../../../../redux-saga/transactions/transactions.redux';

const Withdraw = ({ handleClose }) => {
  const { t } = useTranslation();
  const getCoutry = false;
  const {
    currencyOptions,
    networkOptions,
    allCurrenyTypesLoading,
    getActualAmount,
    convertedAmount,
    handleWithdrawSubmit,
    userWallets,
    NumberFieldValidation,
    withdrawCurrency,
    setWithdrawCurrency,
    handleWithdrawCurrency,
    transactionLimit,
    isTransactionLimitLoading,
    estimationFees,
    isEstimationFeesLoading,
    isAvailableAmountConvetedLoading,
    availableAmountConveted,
    dispatch,
  } = usePaymentTransactionsHooks({ handleClose, getCoutry });

  const initialValues = {
    // cryptoCurrencyCode: withdrawCurrency || '',
    cryptoCurrencyCode: '',
    // networkCode: networkOptions?.[0]?.value || '',
    networkCode: '',
    withdrawalAddress: '',
    withdrawalAmount: '',
    actualAmount: '',
  };

  const filteredWallets = userWallets?.filter((wallet) => wallet?.Currency?.code === withdrawCurrency);
  const availableAmount = Number(filteredWallets?.[0]?.totalAmount || 0);
  const currencyIcon =
    filteredWallets?.[0]?.Currency?.symbol || '/assets/images/stock-images/currency-bitcoin-img.webp';

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <WithdrawWrapper className="withdraw-wrapper">
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={withdrawValidationSchema(t)}
          onSubmit={handleWithdrawSubmit}
        >
          {({ values, setFieldValue, handleChange, handleBlur, setFieldTouched, touched, errors }) => (
            <Form autoComplete="off">
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Box className="currency-dropdown-box">
                    <Typography component="label" className="label-text">
                      {t('Withdraw Currency')}
                    </Typography>
                    <CurrencyDropdown
                      btnText="Select Currency"
                      menuItems={currencyOptions}
                      defaultSelected={currencyOptions?.find((c) => c.value === values.cryptoCurrencyCode)}
                      onSelect={async (option) => {
                        await setFieldValue('cryptoCurrencyCode', option.value);
                        await setFieldTouched('cryptoCurrencyCode', true, true);
                        setWithdrawCurrency(option.value);
                        handleWithdrawCurrency(option.value, setFieldValue, values);
                      }}
                    />
                    {touched.cryptoCurrencyCode && errors.cryptoCurrencyCode && (
                      <ErrorComponent name="cryptoCurrencyCode" />
                    )}
                  </Box>
                </Grid>

                {networkOptions?.length > 0 && (
                  <Grid item xs={12}>
                    <Box className="network-dropdown-box">
                      <Typography component="label" className="label-text">
                        {t('Choose Coin Network')}
                      </Typography>
                      <CurrencyDropdown
                        btnText="Select Network"
                        menuItems={networkOptions}
                        defaultSelected={networkOptions?.find((n) => n.value === values.networkCode)}
                        onSelect={(option) => {
                          setFieldValue('networkCode', option.value, true);
                          setFieldTouched('networkCode', true, true);
                          if (!option.value || option.value === values?.networkCode) return;
                          getActualAmount(option, values);

                          dispatch(getTransactionLimitStart({ fromcurrencyCode: option.value }));
                        }}
                      />
                      {touched.networkCode && errors.networkCode && <ErrorComponent name="networkCode" />}
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    name="withdrawalAddress"
                    inputLabel={t('Withdrawal Address')}
                    placeholder={t('Fill in carefully according to the specific currency')}
                    value={values.withdrawalAddress}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                </Grid>

                {/* <Grid item xs={12}>
                  <Box className="note-text-box warning-box">
                    <AlertIcon />
                    <Typography variant="body1" className="text">
                      {t(
                        'For security purposes, large or suspicious withdrawal may take 1–6 hours for audit process. We appreciate your patience!'
                      )}
                    </Typography>
                  </Box>
                </Grid> */}

                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    name="withdrawalAmount"
                    inputLabel={t('Withdraw Amount')}
                    placeholder={t('Withdraw Amount')}
                    value={values.withdrawalAmount}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={() => getActualAmount('', values)}
                  />

                  <Box className="currency-amount-btn-box">
                    {['Min', '25%', '50%', 'Max'].map((label, idx) => {
                      const percent = label === 'Min' ? 0.2 : label === '25%' ? 0.25 : label === '50%' ? 0.5 : 1;
                      return (
                        <CustomButton
                          key={idx}
                          buttonType="tertiary"
                          fullWidth
                          onClick={() => {
                            setFieldValue('withdrawalAmount', (availableAmount * percent).toFixed(8));
                            getActualAmount('', values);
                          }}
                        >
                          {label}
                        </CustomButton>
                      );
                    })}
                  </Box>

                  <Box
                    className="currency-amount-text-box"
                    display="flex"
                    gap={4}
                    flexWrap="wrap"
                    alignItems="flex-start"
                  >
                    {/* Min Amount */}
                    <Box>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <Typography className="sub-label-text">{t('Min')}:</Typography>
                        <Typography className="highlight-danger">
                          {isTransactionLimitLoading ? (
                            <CircularProgress size={16} />
                          ) : (
                            transactionLimit?.min_amount || 0
                          )}
                        </Typography>
                        <img src={currencyIcon} alt="icon" style={{ width: 14, height: 14 }} />
                      </Box>
                      {transactionLimit?.faitEquivalent && (
                        <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                          <Typography className="highlight-danger" variant="caption">
                            {isTransactionLimitLoading ? (
                              <CircularProgress size={14} />
                            ) : (
                              transactionLimit?.faitEquivalent
                            )}
                          </Typography>
                          <Typography variant="caption" color="error.main">
                            $
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    <Box>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <Typography className="sub-label-text">{t('Available')}:</Typography>
                        <Typography className="highlight-success">{availableAmount}</Typography>
                        <img src={currencyIcon} alt="icon" style={{ width: 14, height: 14 }} />
                      </Box>
                      {availableAmountConveted?.estimated_amount && (
                        <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                          <Typography className="highlight-danger" variant="caption">
                            {isAvailableAmountConvetedLoading ? (
                              <CircularProgress size={14} />
                            ) : (
                              availableAmountConveted?.estimated_amount
                            )}
                          </Typography>
                          <Typography variant="caption" color="error.main">
                            $
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    {estimationFees && values.withdrawalAmount && (
                      <Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Typography className="sub-label-text">{t('Estimation Fees')}:</Typography>
                          <Typography className="highlight-success">
                            {isEstimationFeesLoading ? <CircularProgress size={16} /> : estimationFees?.fee}
                          </Typography>
                          <img src={currencyIcon} alt="icon" style={{ width: 14, height: 14 }} />
                        </Box>
                        {estimationFees?.faitEquivalent && (
                          <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                            <Typography className="highlight-success" variant="caption">
                              {isEstimationFeesLoading ? <CircularProgress size={14} /> : estimationFees.faitEquivalent}
                            </Typography>
                            <Typography variant="caption" color="success.main">
                              $
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={allCurrenyTypesLoading}>
                    {allCurrenyTypesLoading ? <ThreeDotLoader /> : t('Withdraw')}
                  </CustomButton>
                </Grid>

                <Grid item xs={12}>
                  <Box className="note-text-box success-box">
                    <ExclamationCircleIcon />
                    <Typography variant="body1" className="text">
                      {t(
                        'For security purposes, large or suspicious withdrawal may take 1–6 hours for audit process. We appreciate your patience!'
                      )}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
              <UpdateActualAmount convertedAmount={convertedAmount} />
            </Form>
          )}
        </Formik>
      </WithdrawWrapper>
    </CommonStyleWrapper>
  );
};

export default Withdraw;

const UpdateActualAmount = ({ convertedAmount }) => {
  const { values, setFieldValue } = useFormikContext();
  useEffect(() => {
    if (convertedAmount && values?.withdrawalAmount) {
      setFieldValue('actualAmount', convertedAmount);
    } else {
      setFieldValue('actualAmount', '');
    }
  }, [convertedAmount, values?.withdrawalAmount, setFieldValue]);

  return null;
};
