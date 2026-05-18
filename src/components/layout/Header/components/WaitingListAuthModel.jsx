import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import Login from '@page/Auth/Login/Login';
import WaitingListSignup from '@page/Auth/Signup/WaitingListSignup';
import ForgetPassword from '@page/Auth/ForgetPassword/ForgetPassword';
import WaitingListJoined from '@page/Auth/WaitingListJoined/WaitingListJoined';
import PinForm from '@page/Auth/PinModal/PinForm';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import { useDispatch, useSelector } from 'react-redux';
import useAuthHooks from '../hooks/useAuthHooks';
import { getWaitlistDetailsStart } from '../../../../redux-saga/auth/auth.redux';

const WaitingListAuthModel = () => {
  const { t, modalContent: modalContentFromHook } = useAuthHooks();
  const { userData } = useSelector((state) => state.profile);
  const {
    isLoggedIn,
    waitlistUserDetails,
    waitlistUserDetailsLoading,
    signupLoading,
    isVerifyEmailOpen,
    verifyEmailData,
  } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const modalContent =
    userData && (userData?.emailVerified || verifyEmailData?.emailVerified) && isLoggedIn && !isVerifyEmailOpen
      ? 'WaitingListJoined'
      : modalContentFromHook || 'Register';

  // Force modal open by default
  const [isAlwaysOpen, setIsAlwaysOpen] = useState(true);

  // Prevent modal from closing or toggling
  const handlePreventClose = (event, reason) => {
    if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
      // Do nothing to prevent close
    }
  };

  useEffect(() => {
    setIsAlwaysOpen(true);
    if (userData) dispatch(getWaitlistDetailsStart({ userId: userData?.id }));
  }, [userData, isVerifyEmailOpen]);

  return (
    <CustomModalDialog
      open={isAlwaysOpen && !isVerifyEmailOpen}
      onClose={handlePreventClose} // Disable backdrop & escape close
      disableEscapeKeyDown // disable ESC close
      disableBackdropClick // (if supported by CustomModalDialog)
      fullWidth
      hideCloseButton
      maxWidth={
        modalContent === 'Login' || modalContent === 'Register' || modalContent === 'WaitingListJoined'
          ? 'customModal_md'
          : 'xs'
      }
      customModalDialog={
        modalContent === 'Login' ? 'login-modal-dialog' : modalContent === 'Register' ? 'register-modal-dialog' : ''
      }
      dialogTitleContent={
        modalContent === 'Login' ? null : modalContent === 'Register' ? null : modalContent ===
          'WaitingListJoined' ? null : modalContent === 'ForgotPassword' ? (
          <Typography variant="h1" className="dialog-title-text">
            {t('forgotPassword')}
          </Typography>
        ) : modalContent === 'PinForm' || modalContent === 'confirmPinForm' ? (
          <Typography variant="h1" className="dialog-title-text">
            {t('Verify Account')}
          </Typography>
        ) : (
          <Box className="brand-logo-box">
            <img src={BrandLogo} alt="Brand Logo" />
          </Box>
        )
      }
      dialogAuthBgImage={modalContent === 'Login' || modalContent === 'Register' ? true : null}
      isWaitlist
    >
      {modalContent === 'Login' && <Login userData={userData} />}
      {modalContent === 'Register' && <WaitingListSignup userData={userData} />}
      {modalContent === 'ForgotPassword' && <ForgetPassword />}
      {(modalContent === 'PinForm' || modalContent === 'confirmPinForm') && <PinForm />}
      {modalContent === 'WaitingListJoined' && (
        <WaitingListJoined
          userData={userData}
          waitlistUserDetails={waitlistUserDetails}
          waitlistUserDetailsLoading={waitlistUserDetailsLoading || signupLoading}
        />
      )}
    </CustomModalDialog>
  );
};

export default WaitingListAuthModel;
