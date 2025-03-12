import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import useEmailVerifyHook from '../../hooks/useEmailVerifyHook';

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
  } = useEmailVerifyHook();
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
    >
      {!verifyEmailData ? (
        <>
          <Typography>{t('verifyEmailClickingButtonBelow')}</Typography>
          <Typography>{t('linkWillExpire', { time: 10 })}</Typography>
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
              <Typography>{t('emailVerifiedSuccessfully')}</Typography>
              <Typography>{t('wantLogin')}</Typography>
              <Box className="btn-box">
                <CustomButton buttonType="primary" fullWidth onClick={handleLoginPopup}>
                  {t('login')}
                </CustomButton>
              </Box>
            </>
          )}
          {responseMessage?.isTokenExpired && (
            <>
              <Typography>{t('linkExpired')}</Typography>
              <Box className="btn-box">
                <CustomButton buttonType="primary" fullWidth onClick={handleClose}>
                  {t('ok')}
                </CustomButton>
              </Box>
            </>
          )}

          {responseMessage?.isUserAlreadyVerified && <Typography>{t('emailAlreadyVerified')}</Typography>}

          {responseMessage?.isUserNotFound && <Typography>{t('linkIsNotExistTryWithNew')}</Typography>}
        </>
      )}
    </CustomModalDialog>
  );
};

export default Index;
