import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
// import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import usePaymentTransactionsHooks from '../hooks/usePaymentTransactionHook';

const WithdrawalDetails = () => {
  const { t } = useTranslation();
  const { currencyOptions, handleSelectChange, selectedValue, allCurrenyTypesLoading } = usePaymentTransactionsHooks();
  return (
    <Box
      className="auth-form-box auth-login-form-box"
      padding="0 10px"
      display="flex"
      flexDirection="column"
      height="100%"
    >
      <Typography paddingBottom={0.5}>Currency</Typography>

      {allCurrenyTypesLoading ? (
        <ThreeDotLoader />
      ) : (
        <CustomTextField
          inputType="selectField"
          value={selectedValue}
          onChange={handleSelectChange}
          options={currencyOptions}
        />
      )}
      <br />
      {selectedValue && (
        <>
          <Typography paddingBottom={0.5}>Network</Typography>
          <CustomTextField
            inputType="selectField"
            value={selectedValue}
            onChange={handleSelectChange}
            options={currencyOptions}
          />
        </>
      )}

      {/* This ensures the button box stays at the bottom */}
      <Box className="btn-box" marginTop="auto">
        <CustomButton buttonType="primary" type="submit" fullWidth disabled={allCurrenyTypesLoading}>
          {allCurrenyTypesLoading ? <ThreeDotLoader /> : t('Withdraw')}
        </CustomButton>
      </Box>
    </Box>
  );
};

export default WithdrawalDetails;
