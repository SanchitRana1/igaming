import { Box, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import React from 'react';
import { CustomPasswordInput } from '../../components/common-ui/CustomFormInputs/CustomFormInputs';
import { CustomMainButton } from '../../components/common-ui/CustomButtons/CustomButton';
import { SubmitLoaderWrapper } from '../../components/layout/Popup/style';
import useResetPassword from './useResetPassword';
import { handleMouseDownPassword } from '../../helpers/helper';
import PasswordResetWrapper from './style';

const ResetPassword = () => {
  const { t } = useTranslation();
  const {
    loading,
    showPassword,
    userDataError,
    userData,
    success,
    handleUserInputChange,
    handleResetPassword,
    handleUserOnBlur,
    handleClickShowPassword,
  } = useResetPassword(t);

  return (
    <PasswordResetWrapper>
      <Box className="reset-password-wrap">
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            {t('PROFILE.RESET_PASSWORD')}
          </Typography>
        </Box>

        <Box className="form-box">
          <Grid container spacing={1.5}>
            <Grid item xs={12}>
              <CustomPasswordInput
                tooltipTitle={userDataError?.password}
                autoComplete="password"
                fullWidth
                showPassword={showPassword.password}
                error={!!userDataError.password}
                onChange={handleUserInputChange}
                onBlur={handleUserOnBlur}
                id="password"
                name="password"
                value={userData.password}
                handleClickShowPassword={() => handleClickShowPassword('password')}
                handleMouseDownPassword={handleMouseDownPassword}
                tooltipPlacement="top"
                inputLabel={t('COMMON.PASSWORD')}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomPasswordInput
                fullWidth
                autoComplete="new-password"
                showPassword={showPassword.confirmPassword}
                error={!!userDataError.confirmPassword}
                onChange={handleUserInputChange}
                onBlur={handleUserOnBlur}
                id="confirmPassword"
                name="confirmPassword"
                value={userData.confirmPassword}
                handleClickShowPassword={() => handleClickShowPassword('confirmPassword')}
                handleMouseDownPassword={handleMouseDownPassword}
                inputLabel={userDataError?.confirmPassword || t('COMMON.CONFIRM_PASSWORD')}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomMainButton type="submit" disabled={loading || success} onClick={handleResetPassword}>
                {!loading ? t('COMMON.SUBMIT') : <SubmitLoaderWrapper />}
              </CustomMainButton>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </PasswordResetWrapper>
  );
};

export default ResetPassword;
