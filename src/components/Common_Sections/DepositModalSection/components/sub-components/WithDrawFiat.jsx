import React, { useEffect, useMemo, useRef } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import {
  // useDispatch,
  useSelector,
} from 'react-redux';
import { useTranslation } from 'react-i18next';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CurrencyAccordion from '../child-components/CurrencyAccordion';
import { CommonStyleWrapper, DepositWrapper } from './style';
// import { depositSolutionListFiatStart } from '../../../../../redux-saga/transactions/transactions.redux';
import { withdrawFiatValidationSchema } from '../../schema';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import useFiatWithdraw from '../../hooks/useFiatWithdraw ';
import Verification from './Verification';
import { formatCardNumber } from '../../../../../helpers/helper';

const WithDrawFiat = ({ handleClose }) => {
  const { t } = useTranslation();
  const hasSubmitted = useRef(false);
  const {
    currencyOptions,
    selectedCurrency,
    handleFiatDeposit,
    solutionList,
    isDepositSolutionListLoading,
    handleCurrencyChange,
    selectedSolutionId,
    setSelectedSolutionId,
    isWithDrawFiatLoading,
    paymentURL,
  } = useFiatWithdraw();

  const { userWallets } = useSelector((state) => state.user);

  // const visibleCurrencyOptions = useMemo(
  //   () => (currencyOptions || []).filter((cur) => ['USD', 'PAB'].includes(cur.value)),
  //   [currencyOptions]
  // );

  const visibleCurrencyOptions = useMemo(() => currencyOptions || [], [currencyOptions]);

  // const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const {
    isProfileComplete,
    // emailVerified
  } = userData || {};

  useEffect(() => {
    if (hasSubmitted.current && !isWithDrawFiatLoading) {
      hasSubmitted.current = false;
      handleClose?.();
    }
  }, [isWithDrawFiatLoading, handleClose]);

  // useEffect(() => {
  //   dispatch(depositSolutionListFiatStart({ currencyCode: selectedCurrency || 'USD', type: 'withdraw' }));
  // }, [dispatch, selectedCurrency]);
  // useEffect(() => {
  //   if (!selectedCurrency) return;

  //   dispatch(
  //     depositSolutionListFiatStart({
  //       currencyCode: selectedCurrency,
  //       type: 'withdraw',
  //     })
  //   );
  // }, [dispatch, selectedCurrency]);

  const initialValues = {
    currency: selectedCurrency || 'USD',
    method: selectedSolutionId || '',
    amount: '',
    cardPan: '',
  };

  const handleSubmit = (values) => {
    const payload = {
      currencyCode: values.currency,
      amount: values.amount,
      cardPan: values.cardPan.replace(/\s/g, ''),
      solutionId: selectedSolutionId,
    };
    hasSubmitted.current = true;
    handleFiatDeposit(payload);
  };

  return (
    <CommonStyleWrapper>
      <DepositWrapper>
        {/* {(userData && !isProfileComplete) || !emailVerified ? ( */}
        {userData && !isProfileComplete ? (
          <Verification />
        ) : paymentURL ? (
          <Box sx={{ width: '100%', minHeight: '400px', height: '70vh', maxHeight: '600px', border: 'none' }}>
            <iframe
              src={paymentURL}
              title={t('PaymentGateway')}
              width="100%"
              height="100%"
              style={{ border: 'none', borderRadius: 8 }}
              allowFullScreen
            />
          </Box>
        ) : (
          <Formik
            initialValues={initialValues}
            enableReinitialize
            validationSchema={withdrawFiatValidationSchema(t, selectedCurrency)}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, setFieldValue, handleChange, handleBlur }) => {
              const selectedWallet = (userWallets || []).find((w) => w?.Currency?.code === values.currency);
              const availableAmount = selectedWallet?.amount || 0;
              const selectedOption = visibleCurrencyOptions.find((cur) => cur.value === values.currency);
              const currencyIcon = selectedWallet?.Currency?.symbol || selectedOption?.icon;

              return (
                <Form>
                  <Grid container spacing={1}>
                    {/* Currency Dropdown */}
                    <Grid item us={12}>
                      <Box className="currency-dropdown-box">
                        <Typography component="label" className="label-text">
                          {t('WithdrawCurrency')}
                        </Typography>
                        <CurrencyDropdown
                          btnText={t('SelectCurrency')}
                          menuItems={visibleCurrencyOptions}
                          defaultSelected={visibleCurrencyOptions.find((cur) => cur.value === values.currency)}
                          // onSelect={(option) => {
                          //   setFieldValue('currency', option.value);
                          //   handleCurrencyChange(option.value);
                          //   setSelectedSolutionId(null);
                          // }}
                          onSelect={(option) => {
                            setFieldValue('currency', option.value);
                            handleCurrencyChange(option.value);

                            setSelectedSolutionId(null);

                            setFieldValue('method', '');
                            setFieldValue('amount', '');
                            setFieldValue('cardPan', '');
                          }}
                        />
                        {touched.currency && errors.currency && (
                          <Typography className="error-text">{errors.currency}</Typography>
                        )}

                        <Box className="balance-info-box">
                          <Typography className="balance-label">{t('balance')}:</Typography>
                          <Typography className="balance-amount-wrap">
                            {currencyIcon && <img src={currencyIcon} alt="icon" />}
                            {Number(availableAmount).toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* <Grid item us={12}>
                      <Box className="note-text-box warning-box" sx={{ alignItems: 'center !important' }}>
                        <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Bonus" />
                        <Typography variant="body1" className="text">
                          Get extra <Typography component="span">100%</Typography> bonus on minimum of{' '}
                          <Typography component="span">₹1,048.25</Typography> deposit.
                        </Typography>
                      </Box>
                    </Grid> */}

                    <Grid item us={12}>
                      <Box className="currency-dropdown-box">
                        {selectedSolutionId ? (
                          // || values.currency === 'USD'
                          <Box className="payment-details-section">
                            <Grid container spacing={1}>
                              <Grid item xs={12}>
                                <CustomTextField
                                  name="cardPan"
                                  inputType="textField"
                                  inputLabel={t('CardNumber')}
                                  placeholder={t('EnterCardNumber')}
                                  value={values.cardPan}
                                  onChange={(e) => {
                                    const formatted = formatCardNumber(e.target.value);
                                    setFieldValue('cardPan', formatted);
                                  }}
                                  onBlur={handleBlur}
                                  required
                                />
                              </Grid>
                              <Grid item xs={12}>
                                <CustomTextField
                                  name="amount"
                                  inputType="numberField"
                                  inputLabel={t('Amount')}
                                  placeholder={t('Amount')}
                                  value={values.amount}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  required
                                />
                              </Grid>
                              <Grid item xs={12}>
                                <Box className="withdrawal-fee-box">
                                  <Typography className="fee-label">{t('WithdrawalFee')}:</Typography>
                                  <Typography className="fee-amount-wrap">
                                    {currencyIcon && <img src={currencyIcon} alt="icon" />}
                                    {values.amount &&
                                    !Number.isNaN(Number(values.amount)) &&
                                    parseFloat(values.amount) > 0
                                      ? (parseFloat(values.amount) * 0.05).toFixed(2)
                                      : '0.00'}
                                  </Typography>
                                </Box>
                              </Grid>
                            </Grid>
                          </Box>
                        ) : (
                          <>
                            <Typography component="label" className="label-text">
                              {t('WithdrawMethod')}
                            </Typography>
                            <CurrencyAccordion
                              solutionList={solutionList}
                              isLoading={isDepositSolutionListLoading}
                              setSelectedSolutionId={(id) => {
                                setSelectedSolutionId(id);
                                setFieldValue('method', id);
                              }}
                            />
                          </>
                        )}
                      </Box>
                    </Grid>

                    {(selectedSolutionId || values.currency === 'USD') && (
                      <Grid item us={12}>
                        <CustomButton buttonType="primary" type="submit" disabled={isWithDrawFiatLoading} fullWidth>
                          {isWithDrawFiatLoading ? t('Processing') : t('ContinueToWithdraw')}
                        </CustomButton>
                      </Grid>
                    )}
                  </Grid>
                </Form>
              );
            }}
          </Formik>
        )}
      </DepositWrapper>
    </CommonStyleWrapper>
  );
};

export default WithDrawFiat;
