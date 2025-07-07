import React, { useState } from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import * as Yup from 'yup';
import { Formik, Form } from 'formik';

import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import { BuyCryptoWrapper, CommonStyleWrapper } from './style';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import useBuyCrypto from '../../hooks/useBuyCrypto';

const BuyCrypto = () => {
  const [agreed, setAgreed] = useState(false);

  const {
    networkOptions,
    fiatCurrencyOptions,
    cryptoCurrencyOptions,
    selectedCurrency,
    convertedCryptoAmount,
    handleFiatCurrency,
    handleCryptoCurrency,
    handleNetworkCurrency,
    handleBuyCrypto,
  } = useBuyCrypto();

  const depositInitialValues = {
    currencyCode: selectedCurrency || '',
    fiatValue: '',
    cryptoValue: '',
    cryptoCode: '',
    networkCode: '',
  };

  const depositValidationSchema = Yup.object().shape({
    currencyCode: Yup.string().required('Fiat currency is required'),
    fiatValue: Yup.number().required('Fiat value is required').positive('Must be a positive number'),
    cryptoCode: Yup.string().required('Crypto currency is required'),
    // cryptoValue: Yup.number().required('Crypto value is required').positive('Must be a positive number'),
    networkCode: Yup.string().required('Network is required'),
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
                {/* Fiat amount input */}
                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    inputLabel="You pay with"
                    placeholder="Enter fiat amount"
                    value={values.fiatValue}
                    onChange={(e) => setFieldValue('fiatValue', e.target.value)}
                    isError={touched.fiatValue && !!errors.fiatValue}
                    errorMsg={errors.fiatValue}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <CurrencyDropdown
                            btnText="Fiat"
                            menuItems={fiatCurrencyOptions}
                            defaultSelected={selectedCurrency}
                            onSelect={(option) => {
                              handleFiatCurrency(option.value);
                              setFieldValue('currencyCode', option.value);
                            }}
                          />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Crypto amount input */}
                <Grid item xs={12}>
                  <CustomTextField
                    inputType="textField"
                    inputLabel="Estimate to obtain"
                    placeholder="Enter crypto amount"
                    value={convertedCryptoAmount}
                    onChange={(e) => setFieldValue('cryptoValue', e.target.value)}
                    isError={touched.cryptoValue && !!errors.cryptoValue}
                    errorMsg={errors.cryptoValue}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end" sx={{ gap: 1 }}>
                          <CurrencyDropdown
                            btnText="Crypto"
                            menuItems={cryptoCurrencyOptions}
                            onSelect={(option) => {
                              setFieldValue('cryptoCode', option.value);
                              handleCryptoCurrency(option.value, values, setFieldValue);
                            }}
                          />
                          {networkOptions?.length > 0 && (
                            <CurrencyDropdown
                              btnText="Network"
                              menuItems={networkOptions}
                              defaultSelected={networkOptions.find((n) => n.value === values.networkCode)}
                              onSelect={(option) => handleNetworkCurrency(option.value, values, setFieldValue)}
                            />
                          )}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Estimated values (mock) */}
                <Grid item xs={12}>
                  <Box sx={{ borderTop: '1px solid rgb(53, 73, 105)', pt: 1 }}>
                    <Box className="currency-amount-text-box">
                      <Typography className="sub-label-text">Estimate Total (incl. fee)</Typography>
                      <Typography className="sub-label-text highlight">
                        {values?.fiatValue} {values?.currencyCode}
                      </Typography>
                    </Box>
                    <Box className="currency-amount-text-box">
                      <Typography className="sub-label-text">Estimate to obtain</Typography>
                      <Typography className="sub-label-text highlight-success">
                        {convertedCryptoAmount} {values?.networkCode || values?.cryptoCode}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                {/* Disclaimer note */}
                <Grid item xs={12}>
                  <Box className="note-text-box success-box">
                    <ExclamationCircleIcon />
                    <Typography variant="body1" className="text">
                      Depending on the blockchain, the deposit may take a few minutes to 1 hour to arrive.
                    </Typography>
                  </Box>
                </Grid>

                {/* Terms checkbox */}
                <Grid item xs={12}>
                  <CustomTextField
                    inputType="checkboxField"
                    checkboxLabel={
                      <Box display="flex" alignItems="center" flexWrap="wrap">
                        I have read and agree to the
                        <CustomButton buttonType="textButton">disclaimer</CustomButton>.
                      </Box>
                    }
                    value={agreed}
                    onChange={handleCheckboxChange}
                    name="termsAgreement"
                    labelPlacement="end"
                  />
                </Grid>

                {/* Submit button */}
                <Grid item xs={12}>
                  <CustomButton buttonType="primary" fullWidth type="submit" disabled={!agreed || !isValid}>
                    Buy Crypto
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
