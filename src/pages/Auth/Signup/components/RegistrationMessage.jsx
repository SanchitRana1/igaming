import React from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { setOpenAuthPopup, resetSignUp } from '@reduxSaga/auth/auth.redux';
import AuthFormWrapper from '../../style';

const RegistrationMessage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const handleModel = () => {
    dispatch(resetSignUp());
    dispatch(setOpenAuthPopup(false));
  };
  return (
    <AuthFormWrapper>
      <Box className="text-box">
        <Typography variant="h5" className="title-text">
          {t('youHaveRegisteredSuccessfully')}
        </Typography>
        <Typography component="p" className="para-text">
          {t('verifyEmailBeforeLogin')}
        </Typography>
        <Box className="btn-box">
          <CustomButton buttonType="primary" fullWidth onClick={handleModel}>
            {t('ok')}
          </CustomButton>
        </Box>
      </Box>
    </AuthFormWrapper>
  );
};

export default RegistrationMessage;
