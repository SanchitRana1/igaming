import React from 'react';
import { Grid, Stack } from '@mui/material';
import { Form, Formik } from 'formik';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { changePasswordInitialValues, changePasswordSchema } from '../schema';
import useChangePasswordHooks from '../hooks/useChangePasswordHooks';
import MultiFactorAuth from './MultiFactorAuth';

const SecurityDetails = () => {
  const { handleChangePasswordSubmit, t, changePasswordError, changePasswordLoader } = useChangePasswordHooks();
  return (
    <Stack spacing={{ us: 1, lg: 1.75, xl: 2.5 }}>
      <Formik
        enableReinitialize
        initialValues={changePasswordInitialValues}
        validationSchema={changePasswordSchema(t)}
        onSubmit={handleChangePasswordSubmit}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <AccountContentCard
              title={t('changePassword')}
              cardActions={
                <CustomButton buttonType="primary" type="submit" disabled={changePasswordLoader}>
                  {changePasswordLoader ? <ThreeDotLoader /> : t('save')}
                </CustomButton>
              }
            >
              <Grid container spacing={1.5} mb={1.5}>
                <Grid item md={6} us={12}>
                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('oldPassword') })}
                    inputLabel={t('oldPassword')}
                    name="oldPassword"
                    value={values?.oldPassword}
                    onChange={(e) => {
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    error={changePasswordError?.isOldPasswordWrong}
                    helperText={changePasswordError?.isOldPasswordWrong && t('oldPassworedIsWrong')}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1.5}>
                <Grid item md={6} us={12}>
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

                <Grid item md={6} us={12}>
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
      <AccountContentCard title={t('2 Factor Authentication')}>
        <MultiFactorAuth />
      </AccountContentCard>
    </Stack>
  );
};

export default SecurityDetails;
