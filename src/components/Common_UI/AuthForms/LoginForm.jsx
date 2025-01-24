import React from 'react';
import './AuthFormsStyle.scss';
import { Box } from '@mui/material';
import CustomTextField from '../CustomTextField/CustomTextField';
import CustomButton from '../CustomButton/CustomButton';

const LoginForm = () => {
  console.log();

  return (
    <Box className="auth-form-box auth-login-form-box">
      <CustomTextField inputType="textField" placeholder="Enter your email" inputLabel="Email" />
      <CustomTextField inputType="passwordField" placeholder="Enter password" inputLabel="Password" />
      <Box className="btn-box">
        <CustomButton buttonType="primary" fullWidth>
          Login fdsdf
        </CustomButton>
      </Box>
    </Box>
  );
};

export default LoginForm;
