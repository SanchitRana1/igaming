/* eslint-disable react/jsx-props-no-spreading */
import React, { useCallback } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  Typography,
  MenuItem,
  TextField,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  CustomTextField,
  CustomSelect,
  CustomAutocomplete,
} from '../../../../components/common-ui/CustomFormInputs/CustomFormInputs';
import CustomDatePicker from '../../../../components/common-ui/CustomDateTimePicker/CustomDatePicker';
import { ChevronRightIcon, CaretDownIcon } from '../../../../assets/icons';
import { preventSymbolsInNumField } from '../../../../helpers/helper';
import useLevel1KycData from './useLevel1KycData';
import { CustomMainButton } from '../../../../components/common-ui/CustomButtons/CustomButton';
import { GENDER_TYPES } from '../../../../constants';
import LevelStatus from './LevelStatus';
// import StatusChip from './StatusChip';

const Level1 = () => {
  const { t } = useTranslation();
  const {
    expanded,
    LEVEL1,
    LEVEL2,
    userData,
    userDataError,
    countriesListModified,
    kycIdStatus,
    firstNameRef,
    fetchStatusLoading,
    handleSubmit,
    handleUserInputChange,
    handleChange,
  } = useLevel1KycData(t);

  const getGenderTypes = useCallback(() => {
    const types = [];
    Object.keys(GENDER_TYPES).forEach((key) => {
      types.push(
        <MenuItem key={key} value={GENDER_TYPES[ key ]}>
          {t(GENDER_TYPES[ key ])}
        </MenuItem>
      );
    });
    return types;
  }, [ t ]);

  return (
    <Accordion disabled={LEVEL2 || fetchStatusLoading} expanded={expanded} onChange={handleChange}>
      <AccordionSummary expandIcon={<ChevronRightIcon />} aria-controls="panel1bh-content" id="panel1bh-header">
        <Box className="text-box">
          <Typography variant="subtitle1">
            Level 1
            <LevelStatus kycIdStatus={kycIdStatus[ '1' ]} level={LEVEL1} fetchStatusLoading={fetchStatusLoading} />
          </Typography>
          <Typography variant="subtitle2">Name, date of birth, and residential address</Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails autoFocus>
        <Grid container spacing={1.5}>
          <Grid item xs={12}>
            <CustomTextField
              elementRef={firstNameRef}
              id="firstName"
              value={userData?.firstName}
              error={!!userDataError?.firstName}
              label={userDataError?.firstName || t('COMMON.FIRST_NAME')}
              onChange={handleUserInputChange}
              fullWidth
              type="text"
            />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField
              id="lastName"
              value={userData?.lastName}
              onChange={handleUserInputChange}
              error={!!userDataError.lastName}
              label={userDataError?.lastName || t('COMMON.LAST_NAME')}
              fullWidth
              type="text"
            />
          </Grid>
          <Grid item xs={12}>
            <CustomDatePicker
              id="dateOfBirth"
              value={userData?.dateOfBirth}
              fullWidth
              disableFuture
              label="Date of Birth"
              onChange={(newValue) => handleUserInputChange({ target: { id: 'dateOfBirth', value: newValue } })}
            />
          </Grid>

          <Grid item xs={12}>
            <CustomSelect
              name="gender"
              fullWidth
              value={userData?.gender}
              label={userDataError?.gender || t('PROFILE.GENDER')}
              onChange={(e) => handleUserInputChange({ target: { id: e.target.name, value: e.target.value } })}
              error={!!userDataError?.gender}
              displayEmpty
              inputLabel="Gender"
              IconComponent={CaretDownIcon}
            >
              {getGenderTypes()}
            </CustomSelect>
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              id="residentialAddress"
              error={!!userDataError?.residentialAddress}
              label={userDataError?.residentialAddress || t('PROFILE.RESIDENTIAL_ADDRESS')}
              value={userData?.residentialAddress}
              type="text"
              multiline
              rows={2}
              onChange={handleUserInputChange}
            />
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              id="postCode"
              value={userData?.postCode}
              error={!!userDataError?.postCode}
              label={userDataError?.postCode || t('PROFILE.POST_CODE')}
              type="number"
              onKeyDown={preventSymbolsInNumField}
              rows={2}
              onChange={handleUserInputChange}
            />
          </Grid>

          <Grid item xs={12}>
            <CustomAutocomplete
              isOptionEqualToValue={(option, value) => option?.code === value?.code}
              value={userData?.country}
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

          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              id="city"
              value={userData?.city}
              error={!!userDataError?.city}
              label={userDataError?.city || t('PROFILE.CITY')}
              type="text"
              rows={2}
              onChange={handleUserInputChange}
            />
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              id="accountNumber"
              value={userData?.accountNumber}
              error={!!userDataError?.accountNumber}
              label={userDataError?.accountNumber || t('PROFILE.ACCOUNT_NUMBER')}
              onChange={handleUserInputChange}
              type="number"
              onKeyDown={preventSymbolsInNumField}
            />
          </Grid>

          <Grid item xs={12}>
            <CustomMainButton fullWidth onClick={handleSubmit}>
              Submit
            </CustomMainButton>
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
};

export default Level1;
