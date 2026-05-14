import React, { useEffect, useRef } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import {
  //  useDispatch,
  useSelector,
} from 'react-redux';
import { useTranslation } from 'react-i18next';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
// import CurrencyAccordion from '../child-components/CurrencyAccordion';
import { CommonStyleWrapper, DepositWrapper } from './style';
import useFiatDeposit from '../../hooks/useFiatDeposit';
import { depositFiatvalidationSchema } from '../../schema';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
// import { depositSolutionListFiatStart } from '../../../../../redux-saga/transactions/transactions.redux';
import Verification from './Verification';
// import BonusDropdown from '../child-components/BonusDropdown';

// const currencyPayloadMap = {
//   ECU: 'USD',
//   PAB: 'USD',
// };

const DepositFiat = ({ handleClose }) => {
  const { t } = useTranslation();
  const hasSubmitted = useRef(false);
  const {
    currencyOptions,
    selectedCurrency,
    handleFiatDeposit,
    // solutionList,
    // isDepositSolutionListLoading,
    handleCurrencyChange,
    isDepositFiatLoading,
    paymentURL,
    // setBonusType,
  } = useFiatDeposit();

  useEffect(() => {
    if (!hasSubmitted.current || isDepositFiatLoading) return;

    hasSubmitted.current = false;

    if (!paymentURL) {
      handleClose?.();
    }
  }, [isDepositFiatLoading, handleClose, paymentURL]);

  // Only show these two currencies in the deposit currency dropdown
  const visibleCurrencyOptions = (currencyOptions || []).filter((cur) =>
    [
      'USD',
      // 'PAB'
    ].includes(cur.value)
  );

  // const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const { isProfileComplete, emailVerified } = userData || {};
  // const isNewUser = !!userData?.newUser;
  // const referredCode = userData?.referId;
  // const showPromocode = referredCode == null;
  // useEffect(() => {
  //   const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency || 'USD';
  //   dispatch(depositSolutionListFiatStart({ currencyCode: effectiveCurrency, type: 'deposit' }));
  // }, [dispatch, selectedCurrency]);

  const initialValues = {
    currency: selectedCurrency || 'USD',
    amount: '',
    cardNumber: '',
    cvv: '',
    expiryMonth: '',
    expiryYear: '',
    holderName: '',
  };

  const handleSubmit = (values) => {
    const payload = {
      currencyCode: values.currency,
      amount: values.amount,
      cardNumber: values.cardNumber,
      cvv: values.cvv,
      expiryMonth: values.expiryMonth,
      expiryYear: values.expiryYear,
      holderName: values.holderName,
    };
    hasSubmitted.current = true;
    handleFiatDeposit(payload);
  };

  return (
    <CommonStyleWrapper>
      <DepositWrapper>
        {(userData && !isProfileComplete) || !emailVerified ? (
          <Verification />
        ) : paymentURL ? (
          <Box sx={{ width: '100%', minHeight: '400px', height: '70vh', maxHeight: '600px', border: 'none' }}>
            {' '}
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
            validationSchema={depositFiatvalidationSchema(t)}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, setFieldValue, handleChange, handleBlur }) => (
              <Form>
                <Grid container spacing={1}>
                  {/* Currency Dropdown */}
                  <Grid item us={12}>
                    <Box className="currency-dropdown-box">
                      <Typography component="label" className="label-text">
                        {t('DepositCurrency')}
                      </Typography>
                      <CurrencyDropdown
                        btnText={t('SelectCurrency')}
                        // menuItems={currencyOptions}
                        // defaultSelected={currencyOptions.find((cur) => cur.value === values.currency)}

                        // only show USD and PAB as requested
                        menuItems={visibleCurrencyOptions}
                        defaultSelected={visibleCurrencyOptions.find((cur) => cur.value === values.currency)}
                        onSelect={(option) => {
                          setFieldValue('currency', option.value);
                          handleCurrencyChange(option.value);
                        }}
                      />
                      {touched.currency && errors.currency && (
                        <Typography className="error-text">{errors.currency}</Typography>
                      )}
                    </Box>
                  </Grid>
                  {/* {environment !== 'production' && isNewUser && (
                    <Grid item us={12}>
                      <Box className="bonus-dropdown-box">
                        <Typography component="label" className="label-text">
                          {t('ChooseYourBonus')}
                          <Typography component="span" className="input-sub-label-text">
                            {t('MinDeposit')}: 10.00 USDT
                          </Typography>
                        </Typography>

                        <BonusDropdown
                          btnText={t('SelectBonus')}
                          menuItems={currencyOptions}
                          defaultSelected={null}
                          onSelect={() => {
                            // Handle bonus selection - this should not call handleCurrency
                            // TODO: Implement proper bonus handling logic here
                            // For now, we'll just prevent the duplicate currency API call
                          }}
                          isNewUser={isNewUser}
                          showPromocode={showPromocode}
                          onApplyBonus={(bt) => {
                            setBonusType(bt);
                          }}
                        />
                      </Box>
                    </Grid>
                   )} */}

                  {/* <Grid item us={12}>
                    <Box className="note-text-box warning-box" sx={{ alignItems: 'center !important' }}>
                      <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Bonus" />
                      <Typography variant="body1" className="text">
                        Get extra <Typography component="span">100%</Typography> bonus on minimum of{' '}
                        <Typography component="span">₹1,048.25</Typography> deposit.
                      </Typography>
                    </Box>
                  </Grid> */}

                  {/* Card Holder Name - full width */}
                  <Grid item xs={12}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="holderName"
                        inputType="textField"
                        inputLabel={t('Card Holder Name')}
                        placeholder={t('EnterValue')}
                        value={values.holderName}
                        onChange={handleChange}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>

                  {/* Card Number - full width */}
                  <Grid item xs={12}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="cardNumber"
                        inputType="numberField"
                        inputLabel={t('Card Number')}
                        placeholder={t('EnterValue')}
                        value={values.cardNumber}
                        onChange={handleChange}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>

                  {/* CVV & Expiry Month - side by side */}
                  <Grid item xs={6}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="cvv"
                        inputType="passwordField"
                        inputLabel={t('CVV')}
                        placeholder={t('EnterValue')}
                        value={values.cvv}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/\D/g, '');
                          setFieldValue('cvv', digitsOnly);
                        }}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="expiryMonth"
                        inputType="numberField"
                        inputLabel={t('Expiry Month')}
                        placeholder={t('EnterValue')}
                        value={values.expiryMonth}
                        onChange={handleChange}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>

                  {/* Expiry Year & Amount - side by side */}
                  <Grid item xs={6}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="expiryYear"
                        inputType="numberField"
                        inputLabel={t('Expiry Year')}
                        placeholder={t('EnterValue')}
                        value={values.expiryYear}
                        onChange={handleChange}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box className="currency-dropdown-box">
                      <CustomTextField
                        name="amount"
                        inputType="numberField"
                        inputLabel={t('Amount')}
                        placeholder={t('EnterValue')}
                        value={values.amount}
                        onChange={handleChange}
                        required
                        onBlur={handleBlur}
                      />
                    </Box>
                  </Grid>

                  {/* {(selectedSolutionId || values.currency === 'USD') && ( */}
                  <Grid item us={12}>
                    <CustomButton buttonType="primary" type="submit" disabled={isDepositFiatLoading} fullWidth>
                      {isDepositFiatLoading ? t('Processing') : t('ContinueToDeposit')}
                    </CustomButton>
                  </Grid>
                  {/* )}{' '} */}
                </Grid>
              </Form>
            )}
          </Formik>
        )}
      </DepositWrapper>
    </CommonStyleWrapper>
  );
};

export default DepositFiat;
