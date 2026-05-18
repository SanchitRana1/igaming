import React, { useState } from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import * as Yup from 'yup';
import { Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';

import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import { BuyCryptoWrapper, CommonStyleWrapper } from './style';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import useBuyCrypto from '../../hooks/useBuyCrypto';

const BuyCrypto = () => {
  const { t } = useTranslation();
  const [agreed, setAgreed] = useState(false);

  const {
    networkOptions,
    fiatCurrencyOptions,
    cryptoCurrencyOptions,
    DEFAULT_AMOUNT,
    convertedCryptoAmount,
    handleFiatCurrency,
    handleCryptoCurrency,
    handleNetworkCurrency,
    handleBuyCrypto,
    handleAmountChange,
  } = useBuyCrypto();

  const depositInitialValues = {
    fromCurrencyCode: 'USD',
    amount: DEFAULT_AMOUNT,
    cryptoCode: 'BTC',
    toCurrencyCode: '',
  };

  const depositValidationSchema = Yup.object().shape({
    fromCurrencyCode: Yup.string().required(t('FiatCurrencyIsRequired')),
    amount: Yup.number().required(t('FiatValueIsRequired')).positive(t('MustBePositiveNumber')),
    toCurrencyCode: Yup.string().required(t('NetworkIsRequired')),
  });

  const handleCheckboxChange = (e) => setAgreed(e.target.checked);

  return (
    <CommonStyleWrapper>
      <BuyCryptoWrapper>
        <Formik
          enableReinitialize
          initialValues={depositInitialValues}
          validationSchema={depositValidationSchema}
          onSubmit={(values) => {
            if (agreed) handleBuyCrypto(values);
          }}
        >
          {({ values, errors, touched, setFieldValue, isValid }) => (
            <Form autoComplete="off">
              <Grid container spacing={1}>
                <Grid item us={12}>
                  <CustomTextField
                    inputType="textField"
                    inputLabel={t('YouPayWith')}
                    placeholder={t('EnterFiatAmount')}
                    value={values.amount}
                    onChange={(e) => {
                      setFieldValue('amount', e.target.value);
                      handleAmountChange(e.target.value, values);
                    }}
                    isError={touched.amount && !!errors.amount}
                    errorMsg={errors.amount}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <CurrencyDropdown
                            btnText={t('Fiat')}
                            menuItems={fiatCurrencyOptions}
                            defaultSelected={fiatCurrencyOptions.find((n) => n.value === values.fromCurrencyCode)}
                            onSelect={(option) => {
                              handleFiatCurrency(option.value);
                              setFieldValue('fromCurrencyCode', option.value);
                            }}
                          />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item us={12}>
                  <CustomTextField
                    inputType="textField"
                    inputLabel={t('EstimateToObtain')}
                    placeholder={t('EnterCryptoAmount')}
                    value={convertedCryptoAmount}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end" sx={{ gap: 1 }}>
                          <CurrencyDropdown
                            btnText={t('Crypto')}
                            menuItems={cryptoCurrencyOptions}
                            defaultSelected={cryptoCurrencyOptions.find((n) => n.value === values.cryptoCode)}
                            onSelect={(option) => {
                              setFieldValue('cryptoCode', option.value);
                              handleCryptoCurrency(option.value, values, setFieldValue);
                            }}
                          />
                          {networkOptions?.length > 0 && (
                            <CurrencyDropdown
                              btnText={t('Network')}
                              menuItems={networkOptions}
                              defaultSelected={networkOptions.find((n) => n.value === values.toCurrencyCode)}
                              onSelect={(option) => handleNetworkCurrency(option.value, values, setFieldValue)}
                            />
                          )}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item us={12}>
                  <Box className="currency-amount-text-wrap">
                    <Box className="currency-amount-text-box">
                      <Box className="currency-amount-text-box-inner">
                        <Typography className="sub-label-text">{t('EstimateTotalInclFee')}</Typography>
                        <Typography className="sub-label-text highlight">
                          {values?.amount} {values?.fromCurrencyCode}
                        </Typography>
                      </Box>

                      <Box className="currency-amount-text-box-inner">
                        <Typography className="sub-label-text">{t('EstimateToObtain')}</Typography>
                        <Typography className="sub-label-text highlight-success">
                          {convertedCryptoAmount} {values?.toCurrencyCode || values?.cryptoCode}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                <Grid item us={12}>
                  <Box className="note-text-box success-box">
                    <ExclamationCircleIcon />
                    <Typography variant="body1" className="text">
                      {t('DependingOnBlockchainDepositMayTake')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item us={12}>
                  <CustomTextField
                    inputType="checkboxField"
                    checkboxLabel={
                      <Box display="flex" alignItems="center" flexWrap="wrap">
                        {t('IHaveReadAndAgreeToThe')}
                        <CustomButton buttonType="textButton">{t('Disclaimer')}</CustomButton>.
                      </Box>
                    }
                    value={agreed}
                    onChange={handleCheckboxChange}
                    name="termsAgreement"
                    labelPlacement="end"
                  />
                </Grid>

                <Grid item us={12}>
                  <CustomButton buttonType="primary" fullWidth type="submit" disabled={!agreed || !isValid}>
                    {t('BuyCrypto')}
                  </CustomButton>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </BuyCryptoWrapper>
    </CommonStyleWrapper>
  );
};

export default BuyCrypto;
