import React, { useState } from 'react';
import '../ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import dayjs from 'dayjs';
import { Formik, Form } from 'formik';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import ProfileImageUpload from '../../../components/Common_UI/ProfileImageUpload/ProfileImageUpload';
import useProfileHooks from '../hooks/useProfileHooks';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

const GeneralDetails = () => {
  const {
    renderUserSignupSchema,
    handleProfileSubmit,
    t,
    renderPersonalDetailsInitialValues,
    formsTypes,
    isUpdateProfileLoader,
    updateProfileLoader,
    NumberFieldValidation,
    renderCountryData,
  } = useProfileHooks();
  const stateOptions = [
    { value: 'state_01', label: 'Option' },
    { value: 'state_02', label: 'Option' },
    { value: 'state_03', label: 'Option' },
  ];

  const [selectedValue, setSelectedValue] = useState('state_01');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

  // const { renderUserSignupSchema, handleProfileSubmit, t, renderPersonalDetailsInitialValues, formsTypes } =
  //   useProfileHooks();

  return (
    <Stack spacing={2.5}>
      {/* personal details */}
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.personalDetails)}
      >
        {({ values, handleChange, handleBlur, setFieldValue }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('personalDetails')}
              cardActions={
                <CustomButton type="submit" buttonType="primary" disabled={isUpdateProfileLoader}>
                  {updateProfileLoader?.[formsTypes?.personalDetails] ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={12} xs={12}>
                  <ProfileImageUpload />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('firstName') })}
                    inputLabel={t('firstName')}
                    name="firstName"
                    value={values?.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('lastName') })}
                    inputLabel={t('lastName')}
                    name="lastName"
                    value={values?.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('username') })}
                    inputLabel={t('username')}
                    name="username"
                    value={values?.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="dateField"
                    placeholder={t('enterText', { name: t('dateOfBirth') })}
                    inputLabel={t('dateOfBirth')}
                    name="dateOfBirth"
                    value={values?.dateOfBirth ? dayjs(values.dateOfBirth) : null}
                    onChange={(newValue) => {
                      setFieldValue('dateOfBirth', newValue ? newValue.toISOString() : '');
                    }}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="selectField"
                    value={selectedValue}
                    defaultValue={selectedValue[0]}
                    onChange={handleSelectChange}
                    options={stateOptions}
                    inputLabel="Gender"
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      {/* address */}
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.address)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('address')}
              cardActions={
                <CustomButton buttonType="primary" type="submit" disabled={isUpdateProfileLoader}>
                  {updateProfileLoader?.[formsTypes?.address] ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('address') })}
                    inputLabel={t('address')}
                    name="address"
                    value={values?.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('zipCode') })}
                    inputLabel={t('zipCode')}
                    name="zipCode"
                    value={values.zipCode}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="selectField"
                    value={values?.countryCode}
                    onChange={handleChange}
                    name="countryCode"
                    options={renderCountryData}
                    inputLabel="Country"
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    placeholder={t('enterText', { name: t('city') })}
                    inputType="selectField"
                    value={values?.city}
                    onChange={handleChange}
                    name="city"
                    options={renderCountryData}
                    inputLabel={t('city')}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      {/* Email */}
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.email)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title="Email"
              cardActions={
                <CustomButton buttonType="primary" disabled>
                  {updateProfileLoader?.[formsTypes?.email] ? <ThreeDotLoader /> : t('confirmEmail')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={12} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('email') })}
                    inputLabel={t('email')}
                    name="email"
                    value={values?.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>
      {/* phone number */}
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.phoneNumber)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('phoneNumber')}
              subheader={t('weServiceAvailableCountryCodeList')}
              cardActions={
                <CustomButton buttonType="primary" type="submit" disabled={isUpdateProfileLoader}>
                  {updateProfileLoader?.[formsTypes?.phoneNumber] ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="selectField"
                    value={values?.countryCode}
                    onChange={handleChange}
                    name="countryCode"
                    options={renderCountryData}
                    inputLabel="Country"
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('phoneNumber') })}
                    inputLabel={t('phoneNumber')}
                    name="phone"
                    value={values?.phone}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={handleBlur}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>
    </Stack>
  );
};

export default GeneralDetails;
