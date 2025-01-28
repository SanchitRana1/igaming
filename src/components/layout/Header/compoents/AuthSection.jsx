import React from 'react';
import '../HeaderStyle.scss';
import { Box } from '@mui/material';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import LanguageSelector from '../../LanguageSelector/index';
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
        <LanguageSelector />
      </Box>
      <AuthModel />
    </>
  );
};

export default AuthSection;
