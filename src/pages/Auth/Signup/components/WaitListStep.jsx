import React from 'react';
import { Form, Formik } from 'formik';
import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import CustomTextField from '@component/Common_UI/CustomTextField/CustomTextField';
import CustomErrorComponent from '@component/Common_UI/ErrorComponent/CustomErrorComponent';
import { initialValues, waitlistSignupSchema } from '../schema';
import useSignupHook from '../hooks/useSignupHook';
import Captcha from '../../components/captcha/Captcha';
import AuthFormWrapper from '../../style';
import DividerLogo from '../../../../components/Common_UI/DividerLogo';

const AuthStep = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const {
    handleJoinWaitlist,
    signupLoading,
    setCaptcha,
    resetCaptchaTrigger,
    error,
    setError,
    // changeModal
  } = useSignupHook();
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
      <Box className="heading-box">
        <Box className="label-box">
          <Typography className="label-text">{t('LimitedAccess')}</Typography>
          <Typography className="label-text-green">{t('TokenAirdrop')}</Typography>
        </Box>
        {isMobile && <DividerLogo />}
        <Typography variant="h5" className="heading-text">
          {t('JoinOurWaitlist')}
        </Typography>
        <Typography variant="h6" className="sub-heading-text">
          {t('UnlockEasyAccess')}
        </Typography>
      </Box>

      <Formik initialValues={getInitialValues()} validationSchema={waitlistSignupSchema} onSubmit={handleJoinWaitlist}>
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

              {/* <CustomTextField
                inputType="checkboxField"
                name="termsAndCondition"
                value={values?.termsAndCondition}
                onChange={handleChange}
                checkboxLabel={t('termsAndConditionsText')}
                onBlur={handleBlur}
              /> */}

              <CustomTextField
                inputType="textField"
                placeholder={t('enterText', { name: t('referralCode') })}
                inputLabel={`${t('referralCode')} (Optional)`}
                name="referralCode"
                value={values?.referralCode}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
                <Captcha error={error} setCaptcha={setCaptcha} resetCaptchaTrigger={resetCaptchaTrigger} />
              </Stack>
            </Box>

            <Box className="btn-box">
              {error?.resolveErrorFirst && <CustomErrorComponent text={t('resolveAboveErrorFirst')} />}
              <CustomButton buttonType="primary" type="submit" fullWidth disabled={signupLoading}>
                {signupLoading ? <ThreeDotLoader /> : t('JoinWaitlist')}
              </CustomButton>
            </Box>
            {isMobile && (
              <Box className="footer-box">
                <Typography variant="h1" className="sub-heading-text">
                  {t('BigAirdrop')}
                </Typography>
              </Box>
            )}
          </Form>
        )}
      </Formik>
    </AuthFormWrapper>
  );
};

export default AuthStep;
