import React, { useState } from 'react';
import './HeaderStyle.scss';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
// import SocialAuthButtons from '../../Common_UI/AuthForms/SocialAuthButtons';
import Signup from '../../../pages/Auth/Signup/Signup';
import Login from '../../../pages/Auth/Login/Login';
import ForgetPassword from '../../../pages/Auth/ForgetPassword/ForgetPassword';
import { setModalContent } from '../../../redux-saga/auth/auth.redux';
import LanguageSelector from '../LanguageSelector';

const AuthSection = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { modalContent } = useSelector((state) => state.auth);

  const handleOpen = (content) => {
    dispatch(setModalContent(content));
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Box className="auth-btn-box">
        <CustomButton onClick={() => handleOpen('Login')}>{t('login')}</CustomButton>
        <CustomButton buttonType="primary" onClick={() => handleOpen('Register')}>
          {t('register')}
        </CustomButton>
        <LanguageSelector />
      </Box>

      <CustomModalDialog
        onClose={handleClose}
        open={open}
        fullWidth
        maxWidth={modalContent === 'Login' ? 'md' : 'sm'}
        customModalDialog={modalContent === 'Login' ? 'login-modal-dialog' : ''}
        dialogTitleContent={
          modalContent === 'Login' ? (
            <Typography variant="h1" className="dialog-title-text">
              {t('login')}
            </Typography>
          ) : modalContent === 'Register' ? (
            <Box className="brand-logo-box">
              <img src="../../../../public/assets/images/stock-images/brand-logo.webp" alt="Brand Logo" />
            </Box>
          ) : (
            <Typography variant="h1" className="dialog-title-text">
              {t('forgotPassword')}
            </Typography>
          )
        }
        dialogAuthBgImage={
          modalContent === 'Login' ? (
            <>
              <img
                src="../../../../public/assets/images/stock-images/brand-logo.webp"
                className="brand-logo"
                alt="Brand Logo"
              />
              <img src="../../../../public/assets/images/stock-images/bi-logo.webp" className="bi-logo" alt="BI Logo" />
            </>
          ) : modalContent === 'Register' ? null : null
        }
      >
        {modalContent === 'Login' ? <Login /> : modalContent === 'Register' ? <Signup /> : <ForgetPassword />}
      </CustomModalDialog>
    </>
  );
};

export default AuthSection;
