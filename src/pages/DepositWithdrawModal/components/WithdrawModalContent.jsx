import React, { useEffect } from 'react';
import { Box, InputAdornment } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useFormikContext, Formik, Form } from 'formik';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
// import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';
import { withdrawValidationSchema } from '../schema';

const WithdrawModalContent = () => {
  const { t } = useTranslation();
  const getCoutry = false;
  const {
    currencyOptions,
    allCurrenyTypesLoading,
    getActualAmount,
    convertedAmount,
    convertAmountLoading,
    handleWithdrawSubmit,
    selectedCurrency,
    NumberFieldValidation,
  } = usePaymentTransactionsHooks({ getCoutry });
  const initialValues = {
    cryptoCurrencyCode: selectedCurrency || '',
    withdrawalAmount: '',
    actualAmount: '',
    withdrawalAddress: '',
  };
  return (
    <Box className="auth-form-box auth-login-form-box">
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={withdrawValidationSchema(t)}
        onSubmit={(values) => handleWithdrawSubmit(values)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <CustomTextField
              inputType="selectField"
              value={values?.cryptoCurrencyCode || selectedCurrency}
              inputLabel="Currency"
              name="cryptoCurrencyCode"
              onChange={handleChange}
              onBlur={() => getActualAmount({ values })}
              options={currencyOptions}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box className="icon-box">
                      <img
                        src={
                          currencyOptions.filter((option) => option.value === values.cryptoCurrencyCode)[0]?.icon || ''
                        }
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
              inputLabel={t('Amount')}
              name="withdrawalAmount"
              value={values?.amount}
              onKeyDown={NumberFieldValidation}
              onBlur={() => getActualAmount({ values })}
              onChange={handleChange}
            />
            <CustomTextField
              inputType="textField"
              placeholder={t('enterText', { name: t('Amount') })}
              inputLabel={t('Actual Amount')}
              name="actualAmount"
              disabled
              value={convertAmountLoading ? t('loading') : values?.actualAmount}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <CustomTextField
              inputType="textField"
              name="withdrawalAddress"
              inputLabel={t('Address')}
              value={values?.address}
              onBlur={handleBlur}
              onChange={handleChange}
              options={currencyOptions}
            />
            <UpdateActualAmount convertedAmount={convertedAmount} />

            <Box className="btn-box" marginTop="auto">
              <CustomButton buttonType="primary" type="submit" fullWidth disabled={allCurrenyTypesLoading}>
                {allCurrenyTypesLoading ? <ThreeDotLoader /> : t('Withdraw')}
              </CustomButton>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default WithdrawModalContent;

const UpdateActualAmount = ({ convertedAmount }) => {
  const { values, setFieldValue } = useFormikContext();

  useEffect(() => {
    if (convertedAmount && values?.withdrawalAmount) {
      setFieldValue('actualAmount', convertedAmount);
    } else {
      setFieldValue('actualAmount', null);
    }
  }, [convertedAmount, setFieldValue, values?.withdrawalAmount]);

  return null;
};
