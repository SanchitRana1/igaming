import React from 'react';
import { useTheme } from '@emotion/react';
import { useTranslation } from 'react-i18next';
import { Box, Grid, Typography } from '@mui/material';
import { ForgotPasswordFormWrapper, SubmitLoaderWrapper } from '../style';
import useForgotPasswordSubmit from './useForgotPasswordSubmit';
import { CustomTextField } from '../../../common-ui/CustomFormInputs/CustomFormInputs';
import { CustomMainButton } from '../../../common-ui/CustomButtons/CustomButton';

const ForgotPasswordForm = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const {
    userData,
    userDataError,
    forgotLoading,
    emailSent,
    handleLogin,
    handleUserInputChange,
    handleUserOnBlur,
    handleSubmitBtn,
  } = useForgotPasswordSubmit(t);

  return (
    <ForgotPasswordFormWrapper theme={theme}>
      <Typography variant="h1" className="dialog-title">
        Forgot Password Form
      </Typography>
      <Box className="form-wrap">
        <Box component="form" noValidate>
          <Grid container spacing={0.75}>
            {forgotLoading ? (
              <Grid item xs={12} lg={12}>
                <Box textAlign="center">
                  <SubmitLoaderWrapper />
                </Box>
              </Grid>
            ) : !emailSent ? (
              <>
                <Grid item xs={12} lg={12}>
                  <CustomTextField
                    fullWidth
                    type="email"
                    error={!!userDataError}
                    onChange={handleUserInputChange}
                    label={userDataError || t('COMMON.EMAIL_ADDRESS')}
                    onBlur={handleUserOnBlur}
                    autoComplete="email"
                    value={userData}
                  />
                </Grid>
                <Grid item xs={12} lg={12}>
                  <CustomMainButton type="submit" fullWidth onClick={handleSubmitBtn}>
                    {t('COMMON.SUBMIT')}
                  </CustomMainButton>
                </Grid>
              </>
            ) : (
              <Grid item xs={12} lg={12}>
                <Typography>{t('LOGIN_SIGNUP.RESET_PASSWORD_MSG')}</Typography>
              </Grid>
            )}
            <Grid item xs={12} lg={12}>
              <Box display="flex" justifyContent="center" mt={2.063}>
                <Typography variant="button" onClick={handleLogin}>
                  Login
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </ForgotPasswordFormWrapper>
  );
};

export default ForgotPasswordForm;
