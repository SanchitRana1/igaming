import React from 'react';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Form, Formik } from 'formik';
import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import useSimpleLoginHooks from './hooks/useSimpleLoginHooks';
import { initialValues, userLoginSchema } from './schema';
import SocialAuthButtons from '../components/SocialButtons/SocialAuthButtons';
import AuthFormWrapper from '../style';

const Login = ({ userData }) => {
  const { t } = useTranslation();
  const { handleLoginSubmit, changeModal, activeModal, loading, error, isLoggedIn, isWaitlist } = useSimpleLoginHooks();

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-login-form-box">
        {isLoggedIn && userData && !userData?.emailVerified && isWaitlist ? (
          <Box className="verify-mail-centered">
            <Box className="verify-mail-bg">
              <Typography variant="h5" className="verify-mail-text">
                {t('VerifyMailSent')}
              </Typography>
            </Box>
          </Box>
        ) : (
          <>
            <Box className="form-switch-box">
              <Button onClick={() => changeModal('Login')} className={activeModal === 'Login' ? 'active' : ''}>
                {t('login')}
              </Button>
              <Button onClick={() => changeModal('Register')} className={activeModal === 'Register' ? 'active' : ''}>
                {t('registerAccount')}
              </Button>
            </Box>

            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={userLoginSchema}
              onSubmit={handleLoginSubmit}
            >
              {({ values, handleChange, handleBlur }) => (
                <Form autoComplete="off">
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('emailUserName') })}
                    inputLabel={t('emailUserName')}
                    name="userNameOrEmail"
                    value={values?.userNameOrEmail}
                    onChange={(e) => {
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                  />

                  <CustomTextField
                    inputType="passwordField"
                    placeholder={t('enterText', { name: t('password') })}
                    inputLabel={t('password')}
                    name="password"
                    value={values?.password}
                    onChange={(e) => {
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                  />

                  <Box className="btn-box">
                    {error?.invalidCredentials && <CustomErrorComponent text={t('invalidCredentials')} />}
                    <CustomButton buttonType="primary" type="submit" fullWidth disabled={loading}>
                      {loading ? <ThreeDotLoader /> : t('login')}
                    </CustomButton>
                  </Box>
                </Form>
              )}
            </Formik>

            {!isWaitlist && (
              <Box className="auth-form-box">
                <Box className="or-text-box">
                  <Divider className="horizontal-line" />
                  <Typography component="span" className="text">
                    {t('orContinueWith')}
                  </Typography>
                  <Divider className="horizontal-line" />
                </Box>

                <SocialAuthButtons />

                <Stack
                  direction="row"
                  sx={{
                    justifyContent: 'center',
                  }}
                >
                  <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('ForgotPassword')}>
                    {t('forgotPassword')}
                  </CustomButton>
                </Stack>

                {/* <Stack className="form-switch-box">
            <Typography component="p" className="label-text">
              {t('dontHaveAccount')}
            </Typography>
            <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Register')}>
              {t('registerAccount')}
            </CustomButton>
          </Stack> */}
              </Box>
            )}
          </>
        )}
      </Box>
    </AuthFormWrapper>
  );
};

export default Login;
