/* eslint-disable react/jsx-props-no-spreading */
import { Box, Grid, TextField, Typography } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { CustomMainButton, CustomMainDarkButton } from '../../../../components/common-ui/CustomButtons/CustomButton';
import {
  CustomAutocomplete,
  CustomTextField,
} from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import { SubmitLoaderWrapper } from '../style';
import useProfileUpdate from './useProfileUpdate';

const ProfileFields = () => {
  const { t } = useTranslation();
  const {
    userData,
    userDataError,
    updateUserInfoLoading,
    loading,
    countriesListModified,
    editProfileButton,
    isDataChanged,
    handleUserInputChange,
    toggleEditButton,
    handleSubmit,
  } = useProfileUpdate(t);

  return (
    <>
      <Box className="heading-box">
        <Typography variant="h5" className="heading-text">
          Account Info
        </Typography>
        <CustomMainDarkButton className="edit-btn" onClick={toggleEditButton}>
          Edit
        </CustomMainDarkButton>
      </Box>

      <Box className="form-box">
        <Grid component="form" container spacing={1.5}>
          <Grid item xs={12} sm={6}>
            <CustomTextField
              disabled={editProfileButton}
              fullWidth
              type="text"
              id="firstName"
              name="firstName"
              value={userData.firstName}
              error={!!userDataError.firstName}
              label={userDataError?.firstName || t('COMMON.FIRST_NAME')}
              onChange={handleUserInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTextField
              disabled={editProfileButton}
              fullWidth
              type="text"
              id="lastName"
              name="lastName"
              value={userData.lastName}
              error={!!userDataError.lastName}
              label={userDataError?.lastName || t('COMMON.LAST_NAME')}
              onChange={handleUserInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <CustomTextField
              id="address"
              fullWidth
              type="text"
              multiline
              rows={2}
              error={!!userDataError?.address}
              label={userDataError?.address || t('PROFILE.RESIDENTIAL_ADDRESS')}
              value={userData?.address}
              disabled={editProfileButton}
              onChange={handleUserInputChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomAutocomplete
              isOptionEqualToValue={(option, value) => option?.code === value?.code}
              value={userData?.country}
              disabled={editProfileButton}
              fullWidth
              options={countriesListModified}
              onChange={(_, value) =>
                handleUserInputChange({
                  target: { id: 'country', value },
                })
              }
              name="country"
              id="country"
              autoHighlight
              getOptionLabel={(option) => option.name}
              renderOption={(props, option) => {
                if (option.id === 0) {
                  return (
                    <Box display="none !important" component="li" {...props}>
                      {option.name}
                    </Box>
                  );
                }
                return (
                  <Box component="li" {...props}>
                    {option.name}
                  </Box>
                );
              }}
              renderInput={(params) => (
                <TextField
                  name="country"
                  id="country"
                  onChange={handleUserInputChange}
                  error={!!userDataError?.country}
                  {...params}
                  value={userData?.country}
                  label={userDataError?.country || t('COMMON.COUNTRY')}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTextField
              disabled={editProfileButton}
              fullWidth
              type="text"
              id="city"
              value={userData?.city}
              error={!!userDataError?.city}
              label={userDataError?.city || t('PROFILE.CITY')}
              onChange={handleUserInputChange}
            />
          </Grid>
          <Grid item xs={12}>
            <CustomMainButton
              type="submit"
              onClick={handleSubmit}
              disabled={editProfileButton || updateUserInfoLoading || loading || isDataChanged}
            >
              {updateUserInfoLoading ? <SubmitLoaderWrapper /> : t('PROFILE.SAVE_CHANGES')}
            </CustomMainButton>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProfileFields;
