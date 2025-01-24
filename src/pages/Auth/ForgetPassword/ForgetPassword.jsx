import React from 'react';
import '../AuthFormsStyle.scss';
import { Box } from '@mui/material';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';

const ForgetPassword = () => (
  <Box className="auth-form-box auth-forgot-password-form-box">
    <CustomTextField inputType="textField" placeholder="Enter your email" inputLabel="Email" />
    <Box className="btn-box" sx={{ mb: '0 !important' }}>
      <CustomButton buttonType="primary" fullWidth>
        Recover Password
      </CustomButton>
    </Box>
  </Box>
);

export default ForgetPassword;
