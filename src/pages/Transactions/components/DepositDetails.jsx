import React from 'react';
import { Box } from '@mui/material';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
// import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
// import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
// import useSimpleLoginHooks from '../../Auth/Login/hooks/useSimpleLoginHooks';
// import { initialValues, userLoginSchema } from '../../Auth/Login/schema';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';

const DepositDetails = () => {
  const { t } = useTranslation();
  const { handleSelectChange, selectedValue, handleDeposit, isDepositLoading } = usePaymentTransactionsHooks();
  return (
    <Box
      className="auth-form-box auth-login-form-box"
      padding="0 10px"
      display="flex"
      flexDirection="column"
      height="100%"
    >
      <CustomTextField
        inputType="textField"
        placeholder={t('enterText', { name: t('Amount') })}
        inputLabel={t('Amount')}
        name="amount"
        value={selectedValue}
        onChange={(e) => {
          handleSelectChange(e);
        }}
      />
      <Box className="btn-box" marginTop="auto">
        <CustomButton buttonType="primary" onClick={handleDeposit} fullWidth disabled={!selectedValue}>
          {isDepositLoading ? <ThreeDotLoader /> : t('Deposit')}
        </CustomButton>
      </Box>
    </Box>
  );
};

export default DepositDetails;
