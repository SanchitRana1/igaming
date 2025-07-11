import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import { CommonStyleWrapper, TipWrapper } from './style';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';
import { tipValidationSchema } from '../../schema';
import ErrorComponent from '../../../../Common_UI/ErrorComponent/ErrorComponent';

const Tip = () => {
  const { t } = useTranslation();
  const formikHelpersRef = useRef(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const getCountry = false;
  const { handleTipCurrency, tipCurrencyOptions, isDepositTipLoading, handleSendTip, userWallets, selectedCurrency } =
    usePaymentTransactionsHooks({ getCoutry: getCountry });
  const tipInitialValues = {
    currency: '',
    username: '',
    amount: '',
  };

  const currentCurrency = useMemo(
    () => tipCurrencyOptions?.find((curr) => curr?.value === selectedCurrency),
    [tipCurrencyOptions, selectedCurrency]
  );

  // on sending tip
  const handleTip = async (values, helpers) => {
    formikHelpersRef.current = helpers;
    const selectedWallet = userWallets.find((wallet) => wallet.Currency.code === values?.currency);
    if (!selectedWallet) return;
    const currencyId = selectedWallet.Currency.id;
    const payload = {
      currencyId: `${currencyId}`,
      username: values?.username?.toLowerCase(),
      amount: Number(values?.amount),
    };
    handleSendTip(payload); // submitting tip
    setHasSubmitted(true);
  };

  useEffect(() => {
    if (hasSubmitted && !isDepositTipLoading) {
      const { setFieldValue, setFieldTouched } = formikHelpersRef.current || {};
      if (setFieldValue && setFieldTouched) {
        setFieldValue('username', '');
        setFieldTouched('username', false);
        setFieldValue('amount', '');
        setFieldTouched('amount', false);
      }
      setHasSubmitted(false);
    }
  }, [isDepositTipLoading, hasSubmitted]);
  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <TipWrapper className="tip-wrapper">
        <Formik
          enableReinitialize
          validateOnBlur
          validateOnChange
          initialValues={tipInitialValues}
          validationSchema={tipValidationSchema}
          onSubmit={(values, helpers) => handleTip(values, helpers)}
        >
          {({ values, setFieldValue, setFieldTouched, touched, errors }) => (
            <Form autoComplete="off">
              <Grid container spacing={1}>
                <Grid item md={12} sm={12} xs={12} us={12}>
                  <Box className="currency-dropdown-box">
                    <Typography component="label" className="label-text">
                      Currency
                    </Typography>
                    <CurrencyDropdown
                      btnText={t('Select Currency')}
                      menuItems={tipCurrencyOptions}
                      defaultSelected={tipCurrencyOptions.find((c) => c.value === values.currency) || null}
                      onSelect={async (currency) => {
                        await setFieldValue('currency', currency.value);
                        setFieldTouched('currency', true, false);
                        await handleTipCurrency(currency.value, setFieldValue);
                      }}
                    />
                    {touched.currency && errors.currency && <ErrorComponent name="currency" />}
                  </Box>
                </Grid>

                <Grid item md={12} sm={12} xs={12} us={12}>
                  <CustomTextField
                    inputType="textField"
                    name="username"
                    inputLabel="Username"
                    placeholder="Enter Username"
                    required
                    value={values.username}
                    onChange={(e) => setFieldValue('username', e.target.value)}
                    onBlur={() => setFieldTouched('username', true)}
                  />
                </Grid>

                <Grid item md={12} sm={12} xs={12} us={12}>
                  <CustomTextField
                    name="amount"
                    inputType="numberField"
                    inputLabel="Amount"
                    value={values.amount}
                    // inputSubLabel={
                    //   transactionLimit?.min_amount && transactionLimit?.currency_from
                    //     ? `${transactionLimit.min_amount} ${transactionLimit.currency_from.toUpperCase()}`
                    //     : ''
                    // }
                    placeholder="Enter value"
                    required
                    onChange={(e) => setFieldValue('amount', e.target.value)}
                    onBlur={() => setFieldTouched('amount', true)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Box className="icon-box">
                            <img
                              src={
                                currentCurrency
                                  ? currentCurrency?.icon
                                  : '/assets/images/stock-images/currency-bitcoin-img.webp'
                              }
                              alt="Currency"
                            />
                          </Box>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item md={12} sm={12} xs={12} us={12}>
                  <CustomButton buttonType="primary" fullWidth type="submit" disabled={isDepositTipLoading}>
                    {isDepositTipLoading ? 'Sending...' : 'Send Tip'}
                  </CustomButton>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </TipWrapper>
    </CommonStyleWrapper>
  );
};

export default Tip;
