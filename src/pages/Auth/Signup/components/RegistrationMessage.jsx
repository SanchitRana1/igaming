import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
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
      <Stack sx={{ textAlign: 'center' }}>
        <Typography sx={{ color: '#4CAF50', fontSize: '1.5rem' }}>{t('youHaveRegisteredSuccessfully')}</Typography>
        <Typography sx={{ color: '#fff' }}>{t('verifyEmailBeforeLogin')}</Typography>
        <Box mt={3}>
          <CustomButton buttonType="primary" fullWidth onClick={handleModel}>
            {t('ok')}
          </CustomButton>
        </Box>
      </Stack>
    </AuthFormWrapper>
  );
};

export default RegistrationMessage;
