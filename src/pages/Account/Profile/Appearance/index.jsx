import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ProfileWrapper } from '../../style';
import { AppearanceWrapper, SubmitLoaderWrapper } from '../style';
import { CustomTextFieldButton } from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import CustomCheckbox from '../../../../components/common-ui/CustomCheckbox/CustomCheckbox';
import { CustomMainButton } from '../../../../components/common-ui/CustomButtons/CustomButton';
import useAppearanceUpdate from './useAppearanceUpdate';

const Appearance = () => {
  const { t } = useTranslation();
  const {
    userData,
    loading,
    updateUserInfoLoading,
    userDataError,
    isReadOnly,
    isDataChanged,
    handleUserInputChange,
    handleEditClick,
    handleSaveClick,
  } = useAppearanceUpdate(t);

  return (
    <ProfileWrapper>
      <AppearanceWrapper>
        <Box className="form-box">
          <Grid container spacing={1.5}>
            <Grid item xs={12}>
              <CustomTextFieldButton
                disabled={loading}
                id="username"
                fullWidth
                type="text"
                inputLabel={userDataError?.username || t('COMMON.USERNAME')}
                className="large-input-field"
                readOnly={isReadOnly}
                onChange={handleUserInputChange}
                onClick={handleEditClick}
                value={userData.username}
                error={!!userDataError.username}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomCheckbox
                disabled={loading}
                id="privateProfile"
                checked={userData.privateProfile}
                onChange={handleUserInputChange}
                className="profile-settings-checkbox"
                label={
                  <Box className="label-text-box">
                    <Typography variant="subtitle1">Private Profile</Typography>
                    <Typography variant="subtitle2">
                      Public profiles are displayed on leaderboards and live bets
                    </Typography>
                  </Box>
                }
                labelPlacement="start"
              />
            </Grid>

            {isDataChanged ? (
              <Grid item xs={12}>
                <CustomMainButton
                  disabled={loading || updateUserInfoLoading || !isDataChanged}
                  onClick={handleSaveClick}
                >
                  {updateUserInfoLoading ? <SubmitLoaderWrapper /> : t('PROFILE.SAVE_CHANGES')}
                </CustomMainButton>
              </Grid>
            ) : null}
          </Grid>
        </Box>
      </AppearanceWrapper>
    </ProfileWrapper>
  );
};

export default Appearance;
