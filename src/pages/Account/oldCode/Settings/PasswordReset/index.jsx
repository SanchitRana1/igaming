import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ProfileWrapper } from '../../style';
import { PasswordResetWrapper } from '../../Profile/style';
import { CustomMainButton } from '../../../../components/common-ui/CustomButtons/CustomButton';
import { CustomPasswordInput } from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import { handleMouseDownPassword } from '../../../../helpers/helper';
import useChangePassword from './useChangePassword';
import { SubmitLoaderWrapper } from '../../../../components/layout/Popup/style';

const PasswordReset = () => {
  const { t } = useTranslation();
  const {
    loading,
    showPassword,
    userDataError,
    userData,
    handleUserInputChange,
    handleSubmitChangePassword,
    handleUserOnBlur,
    handleClickShowPassword,
  } = useChangePassword(t);

  return (
    <ProfileWrapper>
      <PasswordResetWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            Password Reset
          </Typography>
        </Box>

        <Box component="form" className="form-box">
          <Grid container spacing={1.5}>
            <Grid item xs={12}>
              <CustomPasswordInput
                showPassword={showPassword.oldPassword}
                error={!!userDataError.oldPassword}
                onChange={handleUserInputChange}
                onBlur={handleUserOnBlur}
                id="oldPassword"
                autoComplete="oldPassword"
                value={userData.oldPassword}
                handleClickShowPassword={() => handleClickShowPassword('oldPassword')}
                handleMouseDownPassword={handleMouseDownPassword}
                fullWidth
                type={showPassword}
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                inputLabel={userDataError?.oldPassword || t('PROFILE.OLD_PASSWORD')}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomPasswordInput
                tooltipTitle={userDataError?.newPassword}
                showPassword={showPassword.newPassword}
                error={!!userDataError.newPassword}
                onChange={handleUserInputChange}
                onBlur={handleUserOnBlur}
                id="newPassword"
                value={userData.newPassword}
                handleClickShowPassword={() => handleClickShowPassword('newPassword')}
                handleMouseDownPassword={handleMouseDownPassword}
                tooltipPlacement="top"
                inputLabel={t('PROFILE.NEW_PASSWORD')}
                autoComplete="new-password"
                fullWidth
                type={showPassword}
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomMainButton type="submit" disabled={loading} onClick={handleSubmitChangePassword}>
                {!loading ? t('COMMON.CONFIRM') : <SubmitLoaderWrapper />}
              </CustomMainButton>
            </Grid>
          </Grid>
        </Box>
      </PasswordResetWrapper>
    </ProfileWrapper>
  );
};

export default PasswordReset;
