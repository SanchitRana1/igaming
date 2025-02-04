import React from 'react';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import useForgetPasswordHooks from './hooks/useForgetPasswordHooks';
import { initialValues, userForgetPasswordSchema } from './schema';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';
import AuthFormWrapper from '../style';

const ForgetPassword = () => {
  const { handleForgetPasswordSubmit, resetForgotPasswordData, closePopup, forgotPasswordLoading, error, success } =
    useForgetPasswordHooks();
  const { t } = useTranslation();

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-forgot-password-form-box">
        {success?.isMailSent ? (
          <Box>
            <Typography sx={{ color: '#fff', textAlign: 'center', fontSize: '0.875rem' }}>
              {t('emailSentSuccessfullyToResetPassword')}
            </Typography>
            <Typography
              sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', fontSize: '0.75rem', marginTop: '0.5rem' }}
            >
              {t('linkWillExpire', { time: success?.tokenExpireTime })}
            </Typography>

            <Box className="btn-box" sx={{ mb: '0 !important' }}>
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
                    resetForgotPasswordData(null);
                  }}
                  handleBlur={handleBlur}
                  name="email"
                />
                {error?.emailNotRegistered && (
                  <Typography sx={{ color: 'red', textAlign: 'center', fontSize: '1rem' }}>
                    {t('emailNotRegistered')}
                  </Typography>
                )}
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
