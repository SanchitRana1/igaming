import React from 'react';
import { Box, InputAdornment } from '@mui/material';
import { Formik, Form } from 'formik';
import { QRCodeSVG } from 'qrcode.react';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { useTranslation } from 'react-i18next';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';
import { depositInitialValues, depositValidationSchema } from '../../schema';

const DepositModalContent = () => {
  const { t } = useTranslation();
  const getCoutry = true;
  const { handleDeposit, isDepositLoading, currencyOptions, payAddress } = usePaymentTransactionsHooks({
    getCoutry,
  });
  return (
    <Box className="auth-form-box auth-login-form-box">
      <Formik
        enableReinitialize
        initialValues={depositInitialValues}
        validationSchema={depositValidationSchema(t)}
        onSubmit={(values) => handleDeposit(values)}
      >
        {({ values, handleChange }) => (
          <Form autoComplete="off">
            <CustomTextField
              inputType="selectField"
              value={values?.currencyCode}
              inputLabel="Currency"
              name="currencyCode"
              onChange={handleChange}
              onBlur={() => handleDeposit(values)}
              options={currencyOptions}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box className="icon-box">
                      <img src="/assets/images/stock-images/currency-usd-img.webp" alt="Currency" />
                    </Box>
                  </InputAdornment>
                ),
              }}
            />
            <CustomTextField
              inputType="textField"
              placeholder={t('enterText', { name: t('Amount') })}
              inputLabel={t('Amount')}
              name="amount"
              value={values.amount}
              onBlur={() => handleDeposit(values)}
              onChange={handleChange}
            />
            {values.amount && values?.currencyCode && payAddress && (
              <>
                <CustomTextField
                  inputType="textField"
                  placeholder={t('enterText', { name: t('Amount') })}
                  inputLabel={t('Address')}
                  name="amount"
                  value={payAddress}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Box className="icon-box">
                          <img src="/assets/images/stock-images/currency-usd-img.webp" alt="Currency" />
                        </Box>
                      </InputAdornment>
                    ),
                  }}
                />
                <QRCodeSVG value={payAddress} size={150} />
              </>
            )}
            <Box className="btn-box" marginTop="auto">
              <CustomButton type="submit" buttonType="primary" fullWidth>
                {isDepositLoading ? <ThreeDotLoader /> : t('Deposit')}
              </CustomButton>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default DepositModalContent;
