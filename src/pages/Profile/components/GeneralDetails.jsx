import React, { useEffect, useState } from 'react';
import { Box, Grid, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { Formik, Form } from 'formik';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import ProfileImageUpload from './ProfileImageUpload/ProfileImageUpload';
import useProfileHooks from '../hooks/useProfileHooks';
import MultiFactorAuthWrapper from './style';

const GeneralDetails = () => {
  const {
    handleProfileSubmit,
    t,
    userData,
    renderPersonalDetailsInitialValues,
    isPersonalDetailsReadOnly,
    renderAddressInitialValue,
    renderSocialInitialValue,
    renderPhoneInitialValue,
    formsTypes,
    isUpdateProfileLoader,
    updateProfileLoader,
    NumberFieldValidation,
    handleEmailVerify,
    renderCountryData,
    renderGenderList,
    renderUserSignupSchema,
    renderPhoneNumberSchema,
    renderAddressSchema,
    renderEmailSchema,
    sendVerifyEmailLoader,
  } = useProfileHooks();

  const [bonusCurrency, setBonusCurrency] = useState((userData?.currencyCode || 'USD').toUpperCase());

  useEffect(() => {
    setBonusCurrency((userData?.currencyCode || 'USD').toUpperCase());
  }, [userData?.currencyCode]);

  const toggleBonusCurrency = () => {
    const nextCurrency = bonusCurrency === 'USD' ? 'USDT' : 'USD';
    setBonusCurrency(nextCurrency);
    handleProfileSubmit({ currencyCode: nextCurrency }, formsTypes?.currencyCode);
  };

  const isCurrencyUpdating = updateProfileLoader?.[formsTypes?.currencyCode];

  return (
    <Stack spacing={{ us: 1, lg: 1.75, xl: 2.5 }}>
      {/* PERSONAL DETAILS */}
      <Formik
        enableReinitialize
        initialValues={renderPersonalDetailsInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.personalDetails)}
      >
        {({ values, handleChange, handleBlur, setFieldValue, dirty }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('personalDetails')}
              cardActions={
                <CustomButton type="submit" buttonType="primary" disabled={!dirty || isUpdateProfileLoader}>
                  {updateProfileLoader?.[formsTypes?.personalDetails] ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={12} us={12}>
                  <ProfileImageUpload />
                </Grid>
                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('firstName') })}
                    inputLabel={t('firstName')}
                    required
                    name="firstName"
                    value={values?.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isPersonalDetailsReadOnly}
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('lastName') })}
                    inputLabel={t('lastName')}
                    name="lastName"
                    value={values?.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isPersonalDetailsReadOnly}
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('username') })}
                    inputLabel={t('username')}
                    name="username"
                    value={values?.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="dateField"
                    placeholder={t('enterText', { name: t('dateOfBirth') })}
                    inputLabel={t('dateOfBirth')}
                    name="dateOfBirth"
                    minDate={dayjs('1950-01-01')}
                    // minDate={dayjs().subtract(100, 'year')}
                    maxDate={dayjs().subtract(18, 'year')}
                    value={values?.dateOfBirth ? dayjs(values.dateOfBirth) : null}
                    format="MM/DD/YYYY"
                    onChange={(newValue) => {
                      setFieldValue('dateOfBirth', newValue ? newValue.toISOString() : '');
                    }}
                    onBlur={handleBlur}
                    required
                    disabled={isPersonalDetailsReadOnly}
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="selectField"
                    placeholder="Select Gender"
                    value={values?.gender}
                    onChange={handleChange}
                    name="gender"
                    options={renderGenderList}
                    inputLabel={t('gender')}
                    // required
                    disabled={isPersonalDetailsReadOnly}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      {/* ADDRESS */}
      <Formik
        enableReinitialize
        initialValues={renderAddressInitialValue}
        validationSchema={renderAddressSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.address)}
      >
        {({ values, handleChange, handleBlur, dirty }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('address')}
              cardActions={
                <CustomButton buttonType="primary" type="submit" disabled={!dirty || isUpdateProfileLoader}>
                  {updateProfileLoader?.[formsTypes?.address] ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('address') })}
                    inputLabel={t('address')}
                    name="address"
                    value={values?.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('zipCode') })}
                    inputLabel={t('zipCode')}
                    name="zipCode"
                    value={values.zipCode}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={handleBlur}
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="selectField"
                    placeholder="Select Country"
                    value={values?.countryCode}
                    onChange={handleChange}
                    name="countryCode"
                    options={renderCountryData}
                    inputLabel={t('country')}
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('city') })}
                    inputLabel={t('city')}
                    name="city"
                    value={values?.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      {/* EMAIL ADDRESS */}
      <Formik
        enableReinitialize
        initialValues={renderSocialInitialValue}
        validationSchema={renderEmailSchema}
        onSubmit={(values) => handleEmailVerify(values)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title="Email"
              cardActions={
                <CustomButton
                  buttonType="primary"
                  disabled={userData?.emailVerified || sendVerifyEmailLoader}
                  type="submit"
                >
                  {sendVerifyEmailLoader ? <ThreeDotLoader /> : t('verifyEamil')}
                </CustomButton>
              }
              verified={userData?.emailVerified}
            >
              <Grid container spacing={1.5}>
                <Grid item md={12} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('email') })}
                    inputLabel={t('email')}
                    name="email"
                    value={values?.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={!!userData?.email}
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      {/* PHONE NUMBER */}
      <Formik
        enableReinitialize
        initialValues={renderPhoneInitialValue}
        validationSchema={renderPhoneNumberSchema}
        onSubmit={(values) => handleProfileSubmit(values, formsTypes?.phoneNumber)}
      >
        {({ values, handleChange, handleBlur, dirty }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('phoneNumber')}
              subheader={t('weServiceAvailableCountryCodeList')}
              cardActions={
                <CustomButton
                  buttonType="primary"
                  type="submit"
                  disabled={!dirty || isUpdateProfileLoader || !values?.phone}
                >
                  {updateProfileLoader?.[formsTypes?.phoneNumber] ? <ThreeDotLoader /> : t('submit')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="selectField"
                    value={values?.countryCode}
                    onChange={handleChange}
                    name="countryCode"
                    options={renderCountryData}
                    inputLabel="Country"
                    required
                  />
                </Grid>

                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('phoneNumber') })}
                    inputLabel={t('phoneNumber')}
                    name="phone"
                    value={values?.phone}
                    onChange={handleChange}
                    onKeyDown={NumberFieldValidation}
                    onBlur={handleBlur}
                    required
                  />
                </Grid>
              </Grid>
            </AccountContentCard>
          </Form>
        )}
      </Formik>

      <AccountContentCard title="Claim Bonus currency" subheader="Choose which currency to use when claiming bonuses.">
        <MultiFactorAuthWrapper>
          <Box display="flex" alignItems="center" gap={1.25}>
            <Typography variant="body2" fontWeight={600} color="text.secondary">
              USD
            </Typography>

            <CustomTextField
              inputType="switchField"
              onChange={toggleBonusCurrency}
              switchChecked={bonusCurrency === 'USDT'}
              labelPlacement="end"
              disabled={isCurrencyUpdating}
            />
            <Typography variant="body2" fontWeight={600} color="text.secondary">
              USDT
            </Typography>
          </Box>
        </MultiFactorAuthWrapper>
      </AccountContentCard>
    </Stack>
  );
};

export default GeneralDetails;
