import React from 'react';
import { Box } from '@mui/material';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import AuthModel from './AuthModel';
import useAuthHooks from '../hooks/useAuthHooks';

const AuthSection = () => {
  const { t, handleOpen } = useAuthHooks();
  return (
    <>
      <Box className="auth-btn-box">
        <CustomButton onClick={() => handleOpen('Login')}>{t('login')}</CustomButton>
        <CustomButton buttonType="primary" onClick={() => handleOpen('Register')}>
          {t('register')}
        </CustomButton>
      </Box>
      <AuthModel />
    </>
  );
};

export default AuthSection;
