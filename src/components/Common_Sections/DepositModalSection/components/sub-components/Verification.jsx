import React, { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
// import { Formik, Form } from 'formik';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import { CommonStyleWrapper, VerificationWrapper } from './style';
import useProfileHooks from '../../../../../pages/Profile/hooks/useProfileHooks';
import formsTypes from '../../../../../pages/Profile/constant';

const Tip = ({ userData }) => {
  // const [selectedDate, setSelectedDate] = useState(dayjs(userData?.dateOfBirth));
  // const [selectedCountry, setSelectedCountry] = useState(userData?.countryCode);
  // const [selectedGender, setSelectedGender] = useState(userData?.gender);
  const [formData, setFormData] = useState({
    email: userData?.email || '',
    firstName: userData?.firstName || '',
    lastName: userData?.lastName || '',
    // gender: userData?.gender || '',
    // dateOfBirth: userData?.dateOfBirth ? dayjs(userData?.dateOfBirth) : null,
    dateOfBirth: userData?.dateOfBirth || '',
    address: userData?.address || '',
    postalCode: userData?.zipCode || '',
    city: userData?.city || '',
    country: userData?.countryCode || '',
  });
  const handleChangeDetails = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const [expandedPanel, setExpandedPanel] = useState(false);

  const handleAccordionChange = (panelId) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panelId : false);
  };

  const {
    renderCountryData,
    // renderGenderList,
    handleEmailVerify,
    sendVerifyEmailLoader,
    t,
    handleProfileSubmit,
    updateProfileLoader,
  } = useProfileHooks();

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <VerificationWrapper className="verification-wrapper">
        <Box className="text-box-wrap">
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              Verification Steps
            </Typography>
            <Typography variant="body1" className="para-text">
              Before you deposit, please complete the verification steps below.
            </Typography>
          </Box>
        </Box>
        <CustomAccordion
          panelId="panel1"
          expanded={expandedPanel === 'panel1'}
          onChange={handleAccordionChange('panel1')}
          titleText={
            <>
              Email
              <Typography
                component="span"
                className={`chip-label ${userData?.emailVerified ? 'text-success' : 'text-warning'}`}
              >
                {userData?.emailVerified ? 'Verification Completed !' : 'Required'}
              </Typography>
            </>
          }
          accordionContent={
            <Grid container spacing={1}>
              <Grid item us={12}>
                <CustomTextField
                  name="email"
                  inputType="textField"
                  inputLabel="Email"
                  value={formData?.email}
                  placeholder="Enter email"
                  required
                  onChange={(e) => handleChangeDetails('email', e.target.value)}
                  // onChange={onChange}
                  // onBlur={onBlur}
                  disabled={userData?.emailVerified}
                />
              </Grid>

              <Grid item us={12}>
                <CustomButton
                  buttonType={userData?.emailVerified ? 'secondary' : 'primary'}
                  fullWidth
                  type="submit"
                  onClick={() => handleEmailVerify(formData?.email)}
                  disabled={userData?.emailVerified || sendVerifyEmailLoader}
                >
                  {sendVerifyEmailLoader ? <ThreeDotLoader /> : 'Send Verification Email'}
                </CustomButton>
              </Grid>
            </Grid>
          }
        />

        <CustomAccordion
          panelId="panel2"
          expanded={expandedPanel === 'panel2'}
          onChange={!userData?.isProfileComplete ? handleAccordionChange('panel2') : () => {}}
          titleText={
            <>
              Verify Level 1
              <Typography
                component="span"
                className={`chip-label ${userData?.isProfileComplete ? 'text-success' : 'text-warning'}`}
              >
                {/* Required */}
                {userData?.isProfileComplete ? 'Profile Complete' : `Required`}
              </Typography>
            </>
          }
          accordionContent={
            <Grid container spacing={1}>
              <Grid item sm={6} us={12}>
                <CustomTextField
                  name="firstName"
                  inputType="textField"
                  inputLabel="First Name"
                  placeholder="Enter first name"
                  required
                  value={formData?.firstName}
                  onChange={(e) => handleChangeDetails('firstName', e.target.value)}
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item sm={6} us={12}>
                <CustomTextField
                  name="lastName"
                  inputType="textField"
                  inputLabel="Last Name"
                  value={formData?.lastName}
                  onChange={(e) => handleChangeDetails('lastName', e.target.value)}
                  placeholder="Enter last name"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>
              {/* <Grid item md={6} us={12}>
                <CustomTextField
                  inputType="selectField"
                  inputLabel={t('gender')}
                  value={formData?.gender}
                  onChange={(e) => handleChangeDetails('gender', e.target.value)}
                  name="gender"
                  options={renderGenderList}
                  selectedGender
                  placeholder="Select Gender"
                  required
                />
              </Grid> */}

              <Grid item md={6} us={12}>
                <CustomTextField
                  name="dateOfBirth"
                  inputType="dateField"
                  inputLabel="Date of Birth"
                  // value={formData?.dateOfBirth}
                  value={formData?.dateOfBirth ? dayjs(formData.dateOfBirth) : null}
                  onChange={(date) => {
                    // console.log(date);
                    handleChangeDetails('dateOfBirth', date ? date?.toISOString() : '');
                  }}
                  placeholder={t('enterText', { name: t('dateOfBirth') })}
                  required
                  minDate={dayjs().subtract(100, 'year')}
                  maxDate={dayjs().subtract(18, 'year')}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="address"
                  inputType="textField"
                  inputLabel="Address"
                  // value={userData?.address}
                  value={formData?.address}
                  onChange={(e) => handleChangeDetails('address', e.target.value)}
                  placeholder="Enter address"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="postalCode"
                  inputType="textField"
                  inputLabel="Postal Code"
                  // value={userData?.zipCode}
                  value={formData?.zipCode}
                  onChange={(e) => handleChangeDetails('postalCode', e.target.value)}
                  placeholder="Enter postal code"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="city"
                  inputType="textField"
                  inputLabel="City"
                  // value={userData?.city}
                  value={formData?.city}
                  onChange={(e) => handleChangeDetails('city', e.target.value)}
                  placeholder="Enter city"
                  required
                  // onChange={onChange}
                  // onBlur={onBlur}
                />
              </Grid>

              <Grid item us={12}>
                <CustomTextField
                  name="country"
                  inputType="selectField"
                  inputLabel="Country"
                  // value={selectedCountry}
                  // onChange={(e) => setSelectedCountry(e.target.value)}
                  value={formData?.country}
                  onChange={(e) => handleChangeDetails('country', e.target.value)}
                  placeholder="Choose a country"
                  required
                  options={renderCountryData}
                />
                {/* <CustomTextField
                  inputType="selectField"
                  value={userData?.countryCode}
                  // onChange={handleChange}
                  name="countryCode"
                  options={renderCountryData}
                  inputLabel="Country"
                  required
                /> */}
              </Grid>

              {/* <Grid item us={12}>
                <CustomTextField
                  name="occupation"
                  inputType="textField"
                  inputLabel="Occupation"
                  // value={value}
                  placeholder="Enter occupation"
                  required
                // onChange={onChange}
                // onBlur={onBlur}
                />
              </Grid> */}

              <Grid item us={12}>
                <CustomButton
                  buttonType={userData?.isProfileComplete ? 'secondary' : 'primary'}
                  onClick={() => handleProfileSubmit(formData, formsTypes?.personalDetails)}
                  fullWidth
                  type="submit"
                  disabled={userData?.isProfileComplete}
                >
                  {/* {isProfileComplete ? "verified" : "Submit"} */}
                  {updateProfileLoader?.[formsTypes?.personalDetails] ? <ThreeDotLoader /> : t('submit')}
                </CustomButton>
              </Grid>
            </Grid>
          }
        />
      </VerificationWrapper>
    </CommonStyleWrapper>
  );
};

export default Tip;
