import React, { useState } from 'react';
import './HeaderStyle.scss';
import { Box, Stack, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import RegisterForm from '../../Common_UI/AuthForms/RegisterForm';
import LoginForm from '../../Common_UI/AuthForms/LoginForm';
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
      <div className="auth-btn-box">
        <CustomButton onClick={() => handleOpen('Login')}>Login</CustomButton>
        <CustomButton buttonType="primary" onClick={() => handleOpen('Register')}>
          Register
        </CustomButton>
      </div>

      <CustomModalDialog
        onClose={handleClose}
        open={open}
        dialogTitleContent={
          modalContent === 'Login' ? (
            <Typography variant="h1" className='dialog-title-text'>Login</Typography>
          ) : (
            <Typography variant="h1" className='dialog-title-text'>Register</Typography>
          )
        }
      >
        {modalContent === 'Login' ? (
          <>
            <LoginForm />
            <Box className="auth-form-box">
              <Box className="or-text-box">
                <Typography component="span">Or continue with</Typography>
              </Box>

              <SocialAuthButtons />

              <Stack
                direction="row"
                sx={{
                  justifyContent: 'center',
                }}
              >
                <CustomButton buttonType="textButton" fullWidth={false}>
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
        ) : (
          <RegisterForm />
        )}
      </CustomModalDialog>
    </>
  );
};

export default AuthSection;
