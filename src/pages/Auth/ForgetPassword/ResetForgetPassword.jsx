import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { Form, Formik } from 'formik';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import { resetForgetPasswordInitialValues, resetForgetPasswordSchema } from './schema';
import useResetForgetPasswordHooks from './hooks/useResetForgetPasswordHooks';
import AuthFormWrapper from '../style';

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
      maxWidth="xs"
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          {t('resetPassword')}
        </Typography>
      }
    >
      <AuthFormWrapper>
        <Box className="auth-form-box auth-forgot-password-form-box">
          {resetForgetPasswordData ? (
            <>
              {responseMessage?.isResetPasswordSuccess && (
                <Box className="text-box">
                  <Typography variant="h6" className="title-text">
                    {t('passwordChangedSuccessfully')}
                  </Typography>
                  <Typography variant="body1" className="para-text">
                    {t('wantLogin')} ?
                  </Typography>
                  <Box className="btn-box">
                    <CustomButton buttonType="primary" fullWidth onClick={handleLoginPopup}>
                      {t('login')}
                    </CustomButton>
                  </Box>
                </Box>
              )}
              {responseMessage?.isTokenExpired && (
                <Box className="text-box">
                  <Typography variant="body1" className="para-text">
                    {t('linkExpired')}
                  </Typography>
                  <Box className="btn-box">
                    <CustomButton buttonType="primary" fullWidth onClick={handleClose}>
                      {t('ok')}
                    </CustomButton>
                  </Box>
                </Box>
              )}
            </>
          ) : (
            <Formik
              enableReinitialize
              initialValues={resetForgetPasswordInitialValues}
              validationSchema={resetForgetPasswordSchema}
              onSubmit={handelResetForgetPassword}
            >
              {({ values, handleChange, handleBlur }) => (
                <Form autoComplete="off">
                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('newPassword') })}
                    inputLabel={t('newPassword')}
                    name="password"
                    value={values?.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('confirmPassword') })}
                    inputLabel={t('confirmPassword')}
                    name="confirmPassword"
                    value={values?.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <Box className="btn-box">
                    <CustomButton buttonType="primary" fullWidth type="submit" disabled={resetForgetPasswordLoader}>
                      {resetForgetPasswordLoader ? <ThreeDotLoader /> : t('save')}
                    </CustomButton>
                  </Box>
                </Form>
              )}
            </Formik>
          )}
        </Box>
      </AuthFormWrapper>
    </CustomModalDialog>
  );
};

export default ResetForgetPassword;
