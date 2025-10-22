import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { useDispatch } from 'react-redux';
import useEmailVerifyHook from '../../hooks/useEmailVerifyHook';
import AuthFormWrapper from '../../../style';
import { setVerifyEmailOpen } from '../../../../../redux-saga/auth/auth.redux';

const Index = () => {
  const {
    t,
    isLoggedIn,
    handleClose,
    openModel,
    handleverifyEmail,
    verifyEmailData,
    responseMessage,
    verifyEmailLoader,
    handleLoginPopup,
    isWaitlist,
  } = useEmailVerifyHook();

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setVerifyEmailOpen(true));
  }, []);

  return (
    <CustomModalDialog
      onClose={handleClose}
      open={openModel?.isVerifyEmailPopup}
      fullWidth
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          {responseMessage?.isEmailVerified ? t('emailVerified') : t('verifyYourEmail')}
        </Typography>
      }
      isWaitlist={isWaitlist}
    >
      <AuthFormWrapper>
        <Box className="auth-form-box">
          {!verifyEmailData ? (
            <>
              <Box className="text-box">
                <Typography variant="body1" className="para-text">
                  {t('verifyEmailClickingButtonBelow')}
                </Typography>
                <Typography variant="body1" className="para-text para-text-grey">
                  {t('linkWillExpire', { time: 10 })}
                </Typography>
              </Box>
              <Box className="btn-box">
                <CustomButton buttonType="primary" fullWidth onClick={handleverifyEmail} disabled={verifyEmailLoader}>
                  {verifyEmailLoader ? <ThreeDotLoader /> : t('verifyEamil')}
                </CustomButton>
              </Box>
            </>
          ) : (
            <>
              {responseMessage?.isEmailVerified && !isLoggedIn && (
                <>
                  <Box className="text-box">
                    <Typography variant="body1" className="para-text">
                      {t('emailVerifiedSuccessfully')}
                    </Typography>
                    <Typography variant="body1" className="para-text para-text-grey">
                      {t('wantLogin')}
                    </Typography>
                  </Box>
                  <Box className="btn-box">
                    <CustomButton buttonType="primary" fullWidth onClick={handleLoginPopup}>
                      {t('login')}
                    </CustomButton>
                  </Box>
                </>
              )}
              {responseMessage?.isTokenExpired && (
                <>
                  <Box className="text-box">
                    <Typography variant="body1" className="para-text">
                      {t('linkExpired')}
                    </Typography>
                  </Box>
                  <Box className="btn-box">
                    <CustomButton buttonType="primary" fullWidth onClick={handleClose}>
                      {t('ok')}
                    </CustomButton>
                  </Box>
                </>
              )}

              {responseMessage?.isUserAlreadyVerified && (
                <Box className="text-box">
                  <Typography variant="body1" className="para-text">
                    {t('emailAlreadyVerified')}
                  </Typography>
                </Box>
              )}

              {responseMessage?.isUserNotFound && (
                <Box className="text-box">
                  <Typography variant="body1" className="para-text">
                    {t('linkIsNotExistTryWithNew')}
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Box>
      </AuthFormWrapper>
    </CustomModalDialog>
  );
};

export default Index;
