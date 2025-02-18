import React from 'react';
import { Box, Grid, Stack, Typography } from '@mui/material';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { Form, Formik } from 'formik';
import AccountContentCard from '@component/Common_UI/AccountContentCard/AccountContentCard';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import { resetForgetPasswordInitialValues, resetForgetPasswordSchema } from './schema';
import useResetForgetPasswordHooks from './hooks/useResetForgetPasswordHooks';

const ResetForgetPassword = () => {
  const {
    t,
    openModel,
    handleClose,
    handelResetForgetPassword,
    resetForgetPasswordLoader,
    resetForgetPasswordData,
    handleLoginPopup,
    responseMessage,
  } = useResetForgetPasswordHooks();

  return (
    <CustomModalDialog
      onClose={handleClose}
      open={openModel?.isResetForgetPassword}
      fullWidth
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          {t('resetPassword')}
        </Typography>
      }
    >
      {resetForgetPasswordData ? (
        <>
          {responseMessage?.isResetPasswordSuccess && (
            <>
              <Typography>{t('passwordChangedSuccessfully')}</Typography>
              <Typography>{t('wantLogin')}</Typography>
              <Box className="btn-box">
                <CustomButton buttonType="primary" fullWidth onClick={handleLoginPopup}>
                  {t('login')}
                </CustomButton>
              </Box>
            </>
          )}
          {responseMessage?.isTokenExpired && (
            <>
              <Typography>{t('linkExpired')}</Typography>
              <Box className="btn-box">
                <CustomButton buttonType="primary" fullWidth onClick={handleClose}>
                  {t('ok')}
                </CustomButton>
              </Box>
            </>
          )}
        </>
      ) : (
        <Stack spacing={2.5}>
          <Formik
            enableReinitialize
            initialValues={resetForgetPasswordInitialValues}
            validationSchema={resetForgetPasswordSchema}
            onSubmit={handelResetForgetPassword}
          >
            {({ values, handleChange, handleBlur }) => (
              <Form autoComplete="off">
                <AccountContentCard
                  title={t('changePassword')}
                  cardActions={
                    <CustomButton buttonType="primary" type="submit" disabled={resetForgetPasswordLoader}>
                      {resetForgetPasswordLoader ? <ThreeDotLoader /> : t('save')}
                    </CustomButton>
                  }
                >
                  <Grid container spacing={1.5}>
                    <Grid item xs={12}>
                      <CustomTextField
                        inputType="passwordField"
                        placeholder={t('enterText', { name: t('newPassword') })}
                        inputLabel={t('newPassword')}
                        name="password"
                        value={values?.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </Grid>

                    <Grid item xs={12}>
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
      )}
    </CustomModalDialog>
  );
};

export default ResetForgetPassword;
