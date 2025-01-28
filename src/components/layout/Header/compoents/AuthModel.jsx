import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import useAuthHooks from '../hooks/useAuthHooks';
import Login from '../../../../pages/Auth/Login/Login';
import Signup from '../../../../pages/Auth/Signup/Signup';
import ForgetPassword from '../../../../pages/Auth/ForgetPassword/ForgetPassword';

const AuthModel = () => {
  const { t, modalContent, openAuthPopUp, handleClose } = useAuthHooks();
  return (
    <CustomModalDialog
      onClose={handleClose}
      open={openAuthPopUp}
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
  );
};

export default AuthModel;
