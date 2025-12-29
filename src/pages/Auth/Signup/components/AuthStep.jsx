import React from 'react';
import { Form, Formik } from 'formik';
import { Box, Divider, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import CustomAccordion from '@component/Common_UI/CustomAccordion/CustomAccordion';
import SocialAuthButtons from '../../components/SocialButtons/SocialAuthButtons';
import { initialValues, userSignupSchema } from '../schema';
import useSignupHook from '../hooks/useSignupHook';
import Captcha from '../../components/captcha/Captcha';
import AuthFormWrapper from '../../style';

const AuthStep = () => {
  const { t } = useTranslation();
  const { handleSignupSubmit, signupLoading, setCaptcha, resetCaptchaTrigger, error, setError } = useSignupHook();
  const getInitialValues = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const referralCode = urlParams.get('r');

    if (referralCode) {
      return {
        ...initialValues,
        referralCode: decodeURIComponent(referralCode),
      };
    }

    return initialValues;
  };

  return (
    <AuthFormWrapper>
      <Formik initialValues={getInitialValues()} validationSchema={userSignupSchema} onSubmit={handleSignupSubmit}>
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            {/* hidden input fields to prevent autofill */}
            <input
              type="text"
              name="username"
              style={{ position: 'absolute', left: '-9999px' }}
              tabIndex={-1}
              aria-hidden="true"
            />
            <input
              type="password"
              name="fakepassword"
              style={{ position: 'absolute', left: '-9999px' }}
              tabIndex={-1}
              aria-hidden="true"
            />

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
                required
              />

              <CustomTextField
                inputType="textField"
                placeholder={t('enterText', { name: t('email') })}
                inputLabel={t('email')}
                name="email"
                value={values?.email}
                onChange={(e) => {
                  handleChange(e);
                  setError((prevError) => {
                    if (prevError?.emailExist) {
                      return { ...prevError, emailExist: false };
                    }
                    return prevError;
                  });
                }}
                onBlur={handleBlur}
                error={error?.emailExist}
                helperText={error?.emailExist && t('alreadyExist', { name: t('email') })}
                required
              />

              <CustomTextField
                inputType="passwordField"
                placeholder={t('enterText', { name: t('password') })}
                inputLabel={t('password')}
                name="password"
                value={values?.password}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />

              <CustomTextField
                inputType="checkboxField"
                name="termsAndCondition"
                value={values?.termsAndCondition}
                onChange={handleChange}
                checkboxLabel={t('termsAndConditionsText')}
                onBlur={handleBlur}
              />

              <CustomAccordion
                className="referral-code-accordion"
                titleText={`${t('referralCode')} (Optional)`}
                accordionContent={
                  <CustomTextField
                    inputType="textField"
                    placeholder={t('enterText', { name: t('referralCode') })}
                    // inputLabel={`${t('referralCode')} (Optional)`}
                    name="referralCode"
                    value={values?.referralCode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                }
              />

              <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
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
            <SocialAuthButtons referralCode={values?.referralCode} />

            {/* <Box className="auth-form-box">
              <Stack className="form-switch-box">
                <Typography component="p" className="label-text">
                  {t('alreadyHaveAccount')}
                </Typography>
                <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Login')}>
                  {t('login')}
                </CustomButton>
              </Stack>
            </Box> */}
          </Form>
        )}
      </Formik>
    </AuthFormWrapper>
  );
};

export default AuthStep;
