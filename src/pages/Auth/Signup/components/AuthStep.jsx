import React from 'react';
import { Form, Formik } from 'formik';
import { Box, Divider, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { initialValues, userSignupSchema } from '../schema';
import useSignupHook from '../hooks/useSignupHook';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import SocialAuthButtons from '../../components/SocialButtons/SocialAuthButtons';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import Captcha from '../../components/captcha/Captcha';
import CustomErrorComponent from '../../../../components/Common_UI/ErrorCompoent/CustomErrorComponent';
import AuthFormWrapper from '../../style';

const AuthStep = () => {
  const { t } = useTranslation();
  const { handleSignupSubmit, signupLoading, changeModal, setCaptcha, resetCaptchaTrigger, error, setError } =
    useSignupHook();
  return (
    <AuthFormWrapper>
      <Formik initialValues={initialValues} validationSchema={userSignupSchema} onSubmit={handleSignupSubmit}>
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <Box>
              <CustomTextField
                inputType="textField"
                placeholder={t('enterText', { name: t('username') })}
                inputLabel={t('username')}
                name="username"
                value={values?.username}
                onChange={(e) => {
                  handleChange(e);
                  if (error?.userNameExist) setError({ ...error, userNameExist: false });
                }}
                onBlur={handleBlur}
                error={error?.userNameExist}
                helperText={error?.userNameExist && t('alreadyExist', { name: t('username') })}
              />
              <CustomTextField
                inputType="textField"
                placeholder={t('enterText', { name: t('email') })}
                inputLabel={t('email')}
                name="email"
                value={values?.email}
                onChange={(e) => {
                  handleChange(e);
                  if (error?.emailExist) setError({ ...error, emailExist: false });
                }}
                error={error?.emailExist}
                helperText={error?.emailExist && t('alreadyExist', { name: t('email') })}
              />
              <CustomTextField
                inputType="passwordField"
                placeholder={t('enterText', { name: t('password') })}
                inputLabel={t('password')}
                name="password"
                value={values?.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <CustomTextField
                inputType="checkboxField"
                name="termsAndCondition"
                value={values?.termsAndCondition}
                onChange={handleChange}
                checkboxLabel={t('termsAndConditionsText')}
                onBlur={handleBlur}
              />

              <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
                <Captcha error={error} setCaptcha={setCaptcha} resetCaptchaTrigger={resetCaptchaTrigger} />
              </Stack>
            </Box>

            <Box className="btn-box">
              {error?.resolveErrorFirst && <CustomErrorComponent text={t('resolveAboveErrorFirst')} />}
              <CustomButton buttonType="primary" type="submit" fullWidth disabled={signupLoading}>
                {signupLoading ? <ThreeDotLoader /> : t('register')}
              </CustomButton>
            </Box>
            
            <Box className="or-text-box">
              <Divider className="horizontal-line" />
              <Typography component="span" className="text">
                {t('orContinueWith')}
              </Typography>
              <Divider className="horizontal-line" />
            </Box>
            <SocialAuthButtons />

            <Box className="auth-form-box">
              <Stack className="form-switch-box">
                <Typography component="p" className="label-text">
                  {t('alreadyHaveAccount')}
                </Typography>
                <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Login')}>
                  {t('login')}
                </CustomButton>
              </Stack>
            </Box>
          </Form>
        )}
      </Formik>
    </AuthFormWrapper>
  );
};

export default AuthStep;
