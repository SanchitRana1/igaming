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
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CopyIcon from '../../../../assets/icons/Copy';

const DepositModalContent = () => {
  const { t } = useTranslation();
  const getCoutry = true;
  const { handleDeposit, handleCheckDeposit, isDepositLoading, currencyOptions, payAddress, handleCopyCode } =
    usePaymentTransactionsHooks({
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
              onBlur={() => handleCheckDeposit(values)}
              onChange={handleChange}
              readOnly
            />
            {isDepositLoading ? (
              <ThreeDotLoader />
            ) : (
              values?.amount &&
              values?.currencyCode &&
              payAddress && (
                <>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('Amount') })}
                    inputLabel={t('Address')}
                    name="Address"
                    value={payAddress}
                    onChange={handleChange}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <CustomButtonIcon onClick={() => handleCopyCode(payAddress)}>
                            <CopyIcon />
                          </CustomButtonIcon>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Box className="qrcode-box">
                    <QRCodeSVG value={payAddress} size={150} />
                  </Box>
                </>
              )
            )}

            {!isDepositLoading && (
              <Box className="btn-box" marginTop="auto">
                <CustomButton type="submit" buttonType="primary" fullWidth>
                  {t('getAddress')}
                </CustomButton>
              </Box>
            )}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default DepositModalContent;
