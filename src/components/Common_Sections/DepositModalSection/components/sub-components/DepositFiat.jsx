import React, { useEffect } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CurrencyAccordion from '../child-components/CurrencyAccordion';
import { CommonStyleWrapper, DepositWrapper } from './style';
import useFiatDeposit from '../../hooks/useFiatDeposit';
import { depositFiatvalidationSchema } from '../../schema';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import { depositSolutionListFiatStart } from '../../../../../redux-saga/transactions/transactions.redux';
import Verification from './Verification';

const currencyPayloadMap = {
  ECU: 'USD',
  PAB: 'USD',
};

const DepositFiat = () => {
  const { t } = useTranslation();
  const {
    currencyOptions,
    selectedCurrency,
    handleFiatDeposit,
    solutionList,
    isDepositSolutionListLoading,
    handleCurrencyChange,
    selectedSolutionId,
    setSelectedSolutionId,
    isDepositFiatLoading,
    paymentURL,
  } = useFiatDeposit();

  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { isProfileComplete, emailVerified } = userData || {};

  useEffect(() => {
    const effectiveCurrency = currencyPayloadMap[selectedCurrency] || selectedCurrency || 'USD';
    dispatch(depositSolutionListFiatStart({ currencyCode: effectiveCurrency }));
  }, [dispatch, selectedCurrency]);

  const initialValues = {
    currency: selectedCurrency || '',
    method: selectedSolutionId || '',
    amount: '',
  };

  const handleSubmit = (values) => {
    const payload = {
      currencyCode: values.currency,
      amount: values.amount,
      solutionId: selectedSolutionId,
    };
    handleFiatDeposit(payload);
  };

  return (
    <CommonStyleWrapper>
      <DepositWrapper>
        {(userData && !isProfileComplete) || !emailVerified ? (
          <Verification />
        ) : paymentURL ? (
          <Box sx={{ width: '100%', height: '600px', border: 'none' }}>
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
                        menuItems={currencyOptions}
                        defaultSelected={currencyOptions.find((cur) => cur.value === values.currency)}
                        onSelect={(option) => {
                          setFieldValue('currency', option.value);
                          handleCurrencyChange(option.value);
                          setSelectedSolutionId(null);
                        }}
                      />
                      {touched.currency && errors.currency && (
                        <Typography className="error-text">{errors.currency}</Typography>
                      )}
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
                      ) : (
                        <>
                          <Typography component="label" className="label-text">
                            {t('DepositMethod')}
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

                  {selectedSolutionId && (
                    <Grid item us={12}>
                      <CustomButton buttonType="primary" type="submit" disabled={isDepositFiatLoading} fullWidth>
                        {isDepositFiatLoading ? t('Processing') : t('ContinueToDeposit')}
                      </CustomButton>
                    </Grid>
                  )}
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
