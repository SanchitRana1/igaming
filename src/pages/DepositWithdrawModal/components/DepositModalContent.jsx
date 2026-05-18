import React from 'react';
import { Box, InputAdornment } from '@mui/material';
import { Formik, Form } from 'formik';
import { QRCodeSVG } from 'qrcode.react';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { useTranslation } from 'react-i18next';
import CustomButtonIcon from '@component/Common_UI/CustomButton/CustomButtonIcon';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';
import { depositValidationSchema } from '../schema';
import CustomCopyButton from '../../../components/UI-kit/CustomCopyButton';

const DepositModalContent = () => {
  const getCoutry = false;
  const { t } = useTranslation();
  const {
    handleDeposit,
    handleCheckDeposit,
    isDepositLoading,
    payAddress,
    currencyOptions,
    selectedCurrency,
    handleCopyCode,
    NumberFieldValidation,
  } = usePaymentTransactionsHooks({ getCoutry });
  const depositInitialValues = {
    currencyCode: selectedCurrency || '',
    amount: '',
  };
  return (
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
            value={values.currencyCode || selectedCurrency}
            inputLabel="Currency"
            name="currencyCode"
            onChange={handleChange}
            onBlur={() => handleDeposit(values)}
            options={currencyOptions}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box className="icon-box">
                    <img
                      src={currencyOptions.filter((option) => option.value === values.currencyCode)[0]?.icon || ''}
                      alt="Currency"
                    />
                  </Box>
                </InputAdornment>
              ),
            }}
          />
          <CustomTextField
            inputType="textField"
            placeholder={t('enterText', { name: t('Amount') })}
            inputLabel={t('AmountUSD')}
            name="amount"
            value={values.amount}
            onBlur={() => handleCheckDeposit(values)}
            onKeyDown={NumberFieldValidation}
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
                          <CustomCopyButton />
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
  );
};

export default DepositModalContent;
