import React, { useState, useEffect } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { Formik } from 'formik';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import { CommonStyleWrapper, VerificationWrapper } from './style';
import useProfileHooks from '../../../../../pages/Profile/hooks/useProfileHooks';
import formsTypes from '../../../../../pages/Profile/constant';

const Verification = () => {
  // const [selectedDate, setSelectedDate] = useState(dayjs(userData?.dateOfBirth));
  // const [selectedCountry, setSelectedCountry] = useState(userData?.countryCode);
  // const [selectedGender, setSelectedGender] = useState(userData?.gender);
  const {
    renderCountryData,
    // renderGenderList,
    NumberFieldValidation,
    // handleEmailVerify,
    // sendVerifyEmailLoader,
    t,
    userData,
    handleProfileSubmit,
    updateProfileLoader,
    renderVerificationSchema,
    // renderEmailSchema,
  } = useProfileHooks();

  const [formData, setFormData] = useState({
    email: userData?.email || '',
    firstName: userData?.firstName || '',
    lastName: userData?.lastName || '',
    // gender: userData?.gender || '',
    // dateOfBirth: userData?.dateOfBirth ? dayjs(userData?.dateOfBirth) : null,
    dateOfBirth: userData?.dateOfBirth || '',
    address: userData?.address || '',
    zipCode: userData?.zipCode || '',
    city: userData?.city || '',
    countryCode: userData?.countryCode || '',
    phone: userData?.phone || '',
  });
  const [expandedPanel, setExpandedPanel] = useState(false);

  useEffect(() => {
    if (userData) {
      setFormData({
        email: userData?.email || '',
        firstName: userData?.firstName || '',
        lastName: userData?.lastName || '',
        dateOfBirth: userData?.dateOfBirth || '',
        address: userData?.address || '',
        zipCode: userData?.zipCode || '',
        city: userData?.city || '',
        countryCode: userData?.countryCode || '',
        phone: userData?.phone || '',
      });
    }
  }, [userData]);

  // const handleChangeDetails = (field, value) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     [field]: value,
  //   }));
  // };

  const handleAccordionChange = (panelId) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panelId : false);
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <VerificationWrapper className="verification-wrapper">
        <Box className="text-box-wrap">
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              {t('VerificationSteps')}
            </Typography>
            <Typography variant="body1" className="para-text">
              {t('PleaseCompleteVerificationSteps')}
            </Typography>
          </Box>
        </Box>
        {/* <CustomAccordion
          panelId="panel1"
          expanded={expandedPanel === 'panel1'}
          onChange={handleAccordionChange('panel1')}
          titleText={
            <>
              {t('Email')}
              <Typography
                component="span"
                className={`chip-label ${userData?.emailVerified ? 'text-success' : 'text-warning'}`}
              >
                {userData?.emailVerified ? t('VerificationCompleted') : t('Required')}
              </Typography>
            </>
          }
          accordionContent={
            <Formik
              enableReinitialize
              initialValues={{ email: formData?.email }}
              validationSchema={renderEmailSchema}
              onSubmit={(values) => {
                handleEmailVerify(values);
              }}
            >
              {({ values, handleChange, handleBlur, handleSubmit }) => (
                <Grid container spacing={1}>
                  <Grid item us={12}>
                    <CustomTextField
                      name="email"
                      inputType="textField"
                      inputLabel={t('email')}
                      value={values?.email}
                      placeholder={t('enterEmail')}
                      required
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={userData?.emailVerified}
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomButton
                      buttonType={userData?.emailVerified ? 'secondary' : 'primary'}
                      fullWidth
                      type="submit"
                      onClick={handleSubmit}
                      disabled={userData?.emailVerified || sendVerifyEmailLoader}
                    >
                      {sendVerifyEmailLoader ? <ThreeDotLoader /> : t('SendVerificationEmail')}
                    </CustomButton>
                  </Grid>
                </Grid>
              )}
            </Formik>
          }
        /> */}

        <CustomAccordion
          panelId="panel2"
          expanded={expandedPanel === 'panel2'}
          onChange={handleAccordionChange('panel2')}
          titleText={
            <>
              {t('Profile')}
              <Typography
                component="span"
                className={`chip-label ${userData?.isProfileComplete ? 'text-success' : 'text-warning'}`}
              >
                {/* Required */}
                {userData?.isProfileComplete ? t('ProfileComplete') : t('Required')}
              </Typography>
            </>
          }
          accordionContent={
            <Formik
              enableReinitialize
              initialValues={formData}
              validationSchema={renderVerificationSchema}
              onSubmit={(values) => {
                handleProfileSubmit(values, formsTypes?.personalDetails);
              }}
            >
              {({ values, handleChange, handleBlur, setFieldValue, handleSubmit }) => (
                <Grid container spacing={1}>
                  <Grid item us={12}>
                    <CustomTextField
                      name="firstName"
                      inputType="textField"
                      inputLabel={t('firstName')}
                      placeholder={t('enterFirstName')}
                      required
                      value={values?.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomTextField
                      name="lastName"
                      inputType="textField"
                      inputLabel={t('lastName')}
                      value={values?.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('enterLastName')}
                      required
                    />
                  </Grid>

                  {/* <Grid item us={12}>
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

                  <Grid item us={12}>
                    <CustomTextField
                      name="dateOfBirth"
                      inputType="dateField"
                      inputLabel={t('dateOfBirth')}
                      value={values?.dateOfBirth ? dayjs(values.dateOfBirth) : null}
                      onChange={(date) => {
                        setFieldValue('dateOfBirth', date ? date?.toISOString() : '');
                      }}
                      onBlur={handleBlur}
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
                      inputLabel={t('address')}
                      value={values?.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('enterAddress')}
                      required
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomTextField
                      name="zipCode"
                      inputType="textField"
                      inputLabel={t('postalCode')}
                      value={values?.zipCode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('enterPostalCode')}
                      onKeyDown={NumberFieldValidation}
                      required
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomTextField
                      name="city"
                      inputType="textField"
                      inputLabel={t('city')}
                      value={values?.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('enterCity')}
                      required
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomTextField
                      name="countryCode"
                      inputType="selectField"
                      inputLabel={t('countryCode')}
                      value={values?.countryCode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('chooseACountry')}
                      required
                      options={renderCountryData}
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomTextField
                      inputType="textField"
                      placeholder={t('enterText', { name: t('phoneNumber') })}
                      inputLabel={t('phoneNumber')}
                      name="phone"
                      value={values?.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      onKeyDown={NumberFieldValidation}
                      required
                    />
                  </Grid>

                  <Grid item us={12}>
                    <CustomButton
                      buttonType={userData?.isProfileComplete ? 'secondary' : 'primary'}
                      onClick={handleSubmit}
                      fullWidth
                      type="submit"
                      disabled={userData?.isProfileComplete}
                    >
                      {updateProfileLoader?.[formsTypes?.personalDetails] ? <ThreeDotLoader /> : t('submit')}
                    </CustomButton>
                  </Grid>
                </Grid>
              )}
            </Formik>
          }
        />
      </VerificationWrapper>
    </CommonStyleWrapper>
  );
};

export default Verification;
