import React from 'react';
import './AuthFormsStyle.scss';
import { Box } from '@mui/material';
import CustomTextField from '../CustomTextField/CustomTextField';
import CustomButton from '../CustomButton/CustomButton';

const ForgotPasswordForm = () => {
  console.log();

  return (
    <Box className="auth-form-box auth-forgot-password-form-box">
      <CustomTextField inputType="textField" placeholder="Enter your email" inputLabel="Email" />

      <Box className="btn-box" sx={{ mb: "0 !important" }}>
        <CustomButton buttonType="primary" fullWidth>
          Recover Password
        </CustomButton>
      </Box>
    </Box>
  );
};

export default ForgotPasswordForm;
