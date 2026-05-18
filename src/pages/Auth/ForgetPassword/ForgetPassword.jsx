import React from 'react';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import useForgetPasswordHooks from './hooks/useForgetPasswordHooks';
import { initialValues, userForgetPasswordSchema } from './schema';
import AuthFormWrapper from '../style';

const ForgetPassword = () => {
  const { handleForgetPasswordSubmit, closePopup, forgotPasswordLoading, success } = useForgetPasswordHooks();
  const { t } = useTranslation();

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-forgot-password-form-box">
        {success?.isMailSent ? (
          <Box className="text-box">
            <Typography variant="body1" className="para-text">
              {t('emailSentSuccessfullyToResetPassword')}
            </Typography>
            <Typography variant="body1" className="para-text para-text-grey">
              {t('linkWillExpire', { time: success?.tokenExpireTime })}
            </Typography>

            <Box className="btn-box">
              <CustomButton buttonType="primary" fullWidth onClick={closePopup}>
                {t('ok')}
              </CustomButton>
            </Box>
          </Box>
        ) : (
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={userForgetPasswordSchema}
            onSubmit={handleForgetPasswordSubmit}
          >
            {({ values, handleChange, handleBlur }) => (
              <Form autoComplete="off">
                <CustomTextField
                  inputType="textField"
                  placeholder={t('enterText', { name: t('email') })}
                  inputLabel={t('email')}
                  value={values?.email}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  handleBlur={handleBlur}
                  name="email"
                />
                <Box className="btn-box" sx={{ mb: '0 !important' }}>
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={forgotPasswordLoading}>
                    {forgotPasswordLoading ? <ThreeDotLoader /> : t('recoverPassword')}
                  </CustomButton>
                </Box>
              </Form>
            )}
          </Formik>
        )}
      </Box>
    </AuthFormWrapper>
  );
};

export default ForgetPassword;
