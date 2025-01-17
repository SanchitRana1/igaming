import React from 'react';
import { useTheme } from '@emotion/react';
import { useSelector } from 'react-redux';
import { AuthModalWrapper } from './style';
import LoginForm from './Login/LoginForm';
import SignupForm from './Signup/SignupForm';
import ForgotPasswordForm from './ForgotPassword/ForgotPasswordForm';
import CustomDialog from '../../common-ui/CustomDialog/CustomDialog';
// import PinForm from './PinModal/PinForm';

const AuthModals = ({ toggleModal }) => {
  const theme = useTheme();
  const { openLoginModal, openSignupModal, openForgotPasswordModal, isPinModalOpen } = useSelector((state) => state.UI);
  // const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <CustomDialog
      dialogOpen={openLoginModal || openSignupModal || openForgotPasswordModal || isPinModalOpen}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleModal();
      }}
      aria-labelledby="customized-dialog-title"
    >
      <AuthModalWrapper theme={theme}>
        {openLoginModal && <LoginForm />}
        {openSignupModal && <SignupForm />}
        {openForgotPasswordModal && <ForgotPasswordForm />}
        {/* {isPinModalOpen && <PinForm />} */}
      </AuthModalWrapper>
    </CustomDialog>
  );
};

export default AuthModals;
