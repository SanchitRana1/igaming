import React, { useEffect, useRef } from 'react';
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
import { formatCurrency } from '../../../../../helpers/helper';
// import { CURRENCY_SYMBOL } from '../../../../../utils/constants';

const Withdraw = ({ handleClose }) => {
  const { t } = useTranslation();
  const getCoutry = false;
  const {
    currencyOptions,
    // networkOptions,
    allCurrenyTypesLoading,
    getActualAmount,
    debouncedGetActualAmount,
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
    WithdrawalAmountConveted,
    isWithdrawalAmountConvetedLoading,
    withdrawNetworkOptions,
    withdrawRequestLoading,
    validateAddressLoading,
  } = usePaymentTransactionsHooks({ handleClose, getCoutry, currentRef: 'withdraw' });

  const hasInitialized = useRef(false);
  const handleWithdrawCurrencyRef = useRef(handleWithdrawCurrency);

  useEffect(() => {
    handleWithdrawCurrencyRef.current = handleWithdrawCurrency;
  }, [handleWithdrawCurrency]);

  useEffect(() => {
    if (currencyOptions?.length > 0 && !hasInitialized.current) {
      const solOption = currencyOptions.find((option) => option.value === 'SOL');
      if (solOption && (!withdrawCurrency || withdrawCurrency === 'SOL')) {
        hasInitialized.current = true;
        if (!withdrawCurrency) {
          setWithdrawCurrency('SOL');
        }
        const mockSetFieldValue = async () => {};
        const mockValues = { cryptoCurrencyCode: 'SOL', networkCode: '', withdrawalAmount: '' };
        handleWithdrawCurrencyRef.current('SOL', mockSetFieldValue, mockValues);
      }
    }
  }, [currencyOptions, withdrawCurrency, setWithdrawCurrency]);

  const initialValues = {
    cryptoCurrencyCode: withdrawCurrency || 'SOL',
    // cryptoCurrencyCode: '',
    networkCode:
      withdrawNetworkOptions?.find((item) => item.label.toLowerCase().includes('ethereum'))?.value ||
      withdrawNetworkOptions?.[0]?.value ||
      '',
    // networkCode: '',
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
                <Grid item us={12}>
                  <Box className="currency-dropdown-box">
                    <Typography component="label" className="label-text">
                      {t('Withdraw Currency')}
                      <Typography component="span" className="input-sub-label-text white-text">
                        {isAvailableAmountConvetedLoading ? (
                          <CircularProgress size={14} />
                        ) : (
                          <>
                            <span style={{ color: 'rgb(141, 225, 165)' }}>Available : </span>${' '}
                            {(availableAmountConveted?.estimated_amount &&
                              Number(availableAmountConveted?.estimated_amount).toFixed(2)) ||
                              0}
                          </>
                        )}
                      </Typography>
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

                {/* {networkOptions?.length > 0 && ( */}
                {withdrawNetworkOptions?.length > 0 && (
                  <Grid item us={12}>
                    <Box className="network-dropdown-box">
                      <Typography component="label" className="label-text">
                        {t('Choose Coin Network')}
                      </Typography>
                      <CurrencyDropdown
                        btnText="Select Network"
                        // menuItems={networkOptions}
                        menuItems={withdrawNetworkOptions}
                        // defaultSelected={networkOptions?.find((n) => n.value === values.networkCode)}
                        defaultSelected={withdrawNetworkOptions?.find((n) => n.value === values.networkCode)}
                        onSelect={(option) => {
                          setFieldValue('networkCode', option.value, true);
                          setFieldTouched('networkCode', true, true);
                          if (!option.value || option.value === values?.networkCode) return;

                          getActualAmount(option, values);
                          dispatch(
                            getTransactionLimitStart({
                              currencyCode: option.value,
                              type: 'withdraw',
                              mainCurrency: values.cryptoCurrencyCode,
                            })
                          );
                        }}
                      />
                      {touched.networkCode && errors.networkCode && <ErrorComponent name="networkCode" />}
                    </Box>
                  </Grid>
                )}

                <Grid item us={12}>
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

                {/* <Grid item us={12}>
                  <Box className="note-text-box warning-box">
                    <AlertIcon />
                    <Typography variant="body1" className="text">
                      {t(
                        'For security purposes, large or suspicious withdrawal may take 1–6 hours for audit process. We appreciate your patience!'
                      )}
                    </Typography>
                  </Box>
                </Grid> */}

                <Grid item us={12}>
                  <CustomTextField
                    inputType="textField"
                    name="withdrawalAmount"
                    inputLabel={t('Withdraw Amount')}
                    inputSubLabel={
                      isWithdrawalAmountConvetedLoading ? (
                        <CircularProgress size={14} />
                      ) : (
                        WithdrawalAmountConveted?.estimated_amount && (
                          <>${formatCurrency(WithdrawalAmountConveted?.estimated_amount, 2)}</>
                        )
                      )
                    }
                    placeholder={t('Withdraw Amount')}
                    type="number"
                    value={values.withdrawalAmount}
                    onChange={(e) => {
                      handleChange(e);
                      const value = e.target.value;
                      const numericValue = Number(value);
                      // Only trigger API calls if value is greater than 0
                      if (value && numericValue > 0) {
                        debouncedGetActualAmount(value, values);
                      }
                    }}
                    onKeyDown={NumberFieldValidation}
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
                            const amount =
                              label === 'Min'
                                ? transactionLimit && typeof transactionLimit.min_amount === 'number'
                                  ? transactionLimit.min_amount
                                  : 0.00000001 // Minimum valid amount instead of 0
                                : availableAmount * percent;
                            const finalAmount = Math.max(amount, 0.00000001); // Ensure minimum valid amount
                            setFieldValue('withdrawalAmount', Number(finalAmount).toFixed(8));
                            // Only call API if amount is greater than 0
                            if (finalAmount > 0) {
                              getActualAmount('', values);
                            }
                          }}
                        >
                          {label}
                        </CustomButton>
                      );
                    })}
                  </Box>

                  <Box className="withdraw-amount-text-wrap">
                    <Box className="withdraw-amount-text-box">
                      <Box className="withdraw-amount-text-box-inner">
                        <Typography className="label-text">Minimum Withdrawal:</Typography>
                        <Typography className="text">
                          {isTransactionLimitLoading ? (
                            <CircularProgress size={16} />
                          ) : (
                            `$${formatCurrency(transactionLimit?.fiat_equivalent, 2)} (${formatCurrency(transactionLimit?.result, 2)} ${withdrawCurrency})`
                          )}
                        </Typography>
                      </Box>

                      <Box className="withdraw-amount-text-box-inner">
                        <Typography className="label-text">Withdrawal Fee:</Typography>
                        <Typography className="text">
                          $ {estimationFees?.faitEquivalent ? Number(estimationFees?.faitEquivalent).toFixed(2) : 0}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box className="currency-amount-text-wrap" sx={{ display: 'none !important' }}>
                    <Box className="currency-amount-text-box">
                      <Box className="currency-amount-text-box-inner">
                        <Typography className="sub-label-text">{t('Min')}:</Typography>
                        <Typography className="highlight-danger">
                          {isTransactionLimitLoading ? <CircularProgress size={16} /> : transactionLimit?.result || 0}
                          <img src={currencyIcon} alt="icon" />
                        </Typography>
                      </Box>

                      {transactionLimit?.fiat_equivalent && (
                        <Box className="currency-amount-text-box-inner">
                          <Typography className="highlight-danger">
                            {isTransactionLimitLoading ? (
                              <CircularProgress size={14} />
                            ) : (
                              transactionLimit?.fiat_equivalent
                            )}
                            <img src="/assets/images/stock-images/dollar-yellow.svg" alt="icon" />
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    <Box className="currency-amount-text-box">
                      <Box className="currency-amount-text-box-inner">
                        <Typography className="sub-label-text">{t('Available')}:</Typography>
                        <Typography className="highlight-success">
                          {availableAmount}
                          <img src={currencyIcon} alt="icon" />
                        </Typography>
                      </Box>

                      {availableAmountConveted?.estimated_amount && (
                        <Box className="currency-amount-text-box-inner">
                          <Typography className="highlight-danger">
                            {isAvailableAmountConvetedLoading ? (
                              <CircularProgress size={14} />
                            ) : (
                              availableAmountConveted?.estimated_amount
                            )}
                            <img src="/assets/images/stock-images/dollar-yellow.svg" alt="icon" />
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    {estimationFees && values.withdrawalAmount && (
                      <Box className="currency-amount-text-box">
                        <Box className="currency-amount-text-box-inner">
                          <Typography className="sub-label-text">{t('Estimation Fees')}:</Typography>
                          <Typography className="highlight-success">
                            {isEstimationFeesLoading ? (
                              <CircularProgress size={16} />
                            ) : (
                              Number(estimationFees?.fee).toFixed(2)
                            )}
                            <img src={currencyIcon} alt="icon" />
                          </Typography>
                        </Box>

                        {estimationFees?.faitEquivalent && (
                          <Box className="currency-amount-text-box-inner">
                            <Typography className="highlight-success">
                              {isEstimationFeesLoading ? (
                                <CircularProgress size={14} />
                              ) : (
                                Number(estimationFees.faitEquivalent).toFixed(2)
                              )}
                              <img src="/assets/images/stock-images/dollar-yellow.svg" alt="icon" />
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    )}
                  </Box>
                </Grid>

                <Grid item us={12}>
                  <CustomButton
                    buttonType="primary"
                    type="submit"
                    fullWidth
                    disabled={allCurrenyTypesLoading || withdrawRequestLoading || validateAddressLoading}
                  >
                    {allCurrenyTypesLoading || withdrawRequestLoading || validateAddressLoading ? (
                      <ThreeDotLoader />
                    ) : (
                      t('Withdraw')
                    )}
                  </CustomButton>
                </Grid>

                <Grid item us={12}>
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
