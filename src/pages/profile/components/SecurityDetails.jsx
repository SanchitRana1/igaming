import React from 'react';
import '../ProfileSectionStyle.scss';
import { Grid, Stack } from '@mui/material';
import { Form, Formik } from 'formik';
import AccountContentCard from '../../../components/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import { changePasswordInitialValues } from '../schema';
import useProfileHooks from '../hooks/useProfileHooks';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

const SecurityDetails = () => {
  const { renderUserSignupSchema, handleChangePasswordSubmit, t, changePasswordError, changePasswordLoader } =
    useProfileHooks();
  return (
    <Stack spacing={2.5}>
      <Formik
        initialValues={changePasswordInitialValues}
        validationSchema={renderUserSignupSchema}
        onSubmit={handleChangePasswordSubmit}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title="Change Password"
              cardActions={
                <CustomButton buttonType="primary" type="submit">
                  {changePasswordLoader ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5}>
                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('oldPassword') })}
                    inputLabel={t('oldPassword')}
                    name="oldPassword"
                    value={values?.oldPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={changePasswordError?.isOldPasswordWrong}
                    helperText={changePasswordError?.isOldPasswordWrong && t('oldPassworedIsWrong')}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('newPassword') })}
                    inputLabel={t('newPassword')}
                    name="newPassword"
                    value={values?.newPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </Grid>

                <Grid item md={6} xs={12}>
                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('confirmPassword') })}
                    inputLabel={t('confirmPassword')}
                    name="confirmPassword"
                    value={values?.confirmPassword}
                    onChange={handleChange}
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

export default SecurityDetails;
