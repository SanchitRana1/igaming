import React from 'react';
import { Box } from '@mui/material';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { useTranslation } from 'react-i18next';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';

const DepositModalContent = () => {
  const { t } = useTranslation();
  const getCoutry = false;
  const { handleSelectChange, selectedValue, handleDeposit, isDepositLoading } = usePaymentTransactionsHooks({
    getCoutry,
  });
  return (
    <Box className="auth-form-box auth-login-form-box">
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

export default DepositModalContent;
