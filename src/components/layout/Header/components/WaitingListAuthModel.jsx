import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import Login from '@page/Auth/Login/Login';
import WaitingListSignup from '@page/Auth/Signup/WaitingListSignup';
import ForgetPassword from '@page/Auth/ForgetPassword/ForgetPassword';
import WaitingListJoined from '@page/Auth/WaitingListJoined/WaitingListJoined';
import PinForm from '@page/Auth/PinModal/PinForm';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import BILogo from '@stock-images/bi-logo.webp';
import { useDispatch, useSelector } from 'react-redux';
import useAuthHooks from '../hooks/useAuthHooks';
import { getWaitlistDetailsStart } from '../../../../redux-saga/auth/auth.redux';

const WaitingListAuthModel = () => {
  const { t, modalContent: modalContentFromHook } = useAuthHooks();
  const { userData } = useSelector((state) => state.profile);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { waitlistUserDetails, waitlistUserDetailsLoading } = useSelector((state) => state.auth);
  const modalContent = userData && isLoggedIn ? 'WaitingListJoined' : modalContentFromHook || 'Register';
  // const modalContent = modalContentFromHook || 'Register';
  // console.log('modalContent',modalContent)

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
  }, [userData]);

  return (
    <CustomModalDialog
      open={isAlwaysOpen} // Always open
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
      dialogAuthBgImage={
        modalContent === 'Login' || modalContent === 'Register' ? (
          <>
            <img src={BrandLogo} className="brand-logo" alt="Brand Logo" />
            <img src={BILogo} className="bi-logo" alt="BI Logo" />
            <Typography className="auth-img-text">
              Enjoy a 200% deposit bonus,
              <br /> Match upto $25,000
            </Typography>
          </>
        ) : null
      }
      isWaitlist
    >
      {modalContent === 'Login' && <Login />}
      {modalContent === 'Register' && <WaitingListSignup />}
      {modalContent === 'ForgotPassword' && <ForgetPassword />}
      {(modalContent === 'PinForm' || modalContent === 'confirmPinForm') && <PinForm />}
      {modalContent === 'WaitingListJoined' && (
        <WaitingListJoined
          waitlistUserDetails={waitlistUserDetails}
          waitlistUserDetailsLoading={waitlistUserDetailsLoading}
        />
      )}
    </CustomModalDialog>
  );
};

export default WaitingListAuthModel;
