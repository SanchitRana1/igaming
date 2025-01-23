import React, { useState } from 'react';
import './HeaderStyle.scss';
import { Box, Divider, Stack, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import LoginForm from '../../Common_UI/AuthForms/LoginForm';
import RegisterForm from '../../Common_UI/AuthForms/RegisterForm';
import ForgotPasswordForm from '../../Common_UI/AuthForms/ForgotPasswordForm';
import SocialAuthButtons from '../../Common_UI/AuthForms/SocialAuthButtons';

const AuthSection = () => {
  const [open, setOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');

  const handleOpen = (content) => {
    setModalContent(content);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Box className="auth-btn-box">
        <CustomButton onClick={() => handleOpen('Login')}>Login</CustomButton>
        <CustomButton buttonType="primary" onClick={() => handleOpen('Register')}>
          Register
        </CustomButton>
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
              Login
            </Typography>
          ) : modalContent === 'Register' ? (
            <Box className="brand-logo-box">
              <img src="../../../../public/assets/images/stock-images/brand-logo.webp" alt="Brand Logo" />
            </Box>
          ) : (
            <Typography variant="h1" className="dialog-title-text">
              Forgot Password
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
        {modalContent === 'Login' ? (
          <>
            <LoginForm />
            <Box className="auth-form-box">
              <Box className="or-text-box">
                <Divider className="horizontal-line" />
                <Typography component="span" className="text">
                  Or continue with
                </Typography>
                <Divider className="horizontal-line" />
              </Box>

              <SocialAuthButtons />

              <Stack
                direction="row"
                sx={{
                  justifyContent: 'center',
                }}
              >
                <CustomButton buttonType="textButton" fullWidth={false} onClick={() => handleOpen('ForgotPassword')}>
                  Forgot Password
                </CustomButton>
              </Stack>

              <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap' }} className="form-switch-box">
                <Typography component="p" className="label-text">
                  Don’t have an account?
                </Typography>
                <CustomButton buttonType="textButton" fullWidth={false} onClick={() => handleOpen('Register')}>
                  Register an Account
                </CustomButton>
              </Stack>
            </Box>
          </>
        ) : modalContent === 'Register' ? (
          <>
            <RegisterForm />
            <Box className="auth-form-box">
              <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap' }} className="form-switch-box">
                <Typography component="p" className="label-text">
                  Already have an account?
                </Typography>
                <CustomButton buttonType="textButton" fullWidth={false} onClick={() => handleOpen('Login')}>
                  Login
                </CustomButton>
              </Stack>
            </Box>
          </>
        ) : (
          <ForgotPasswordForm />
        )}
      </CustomModalDialog>
    </>
  );
};

export default AuthSection;
