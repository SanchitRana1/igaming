import React from 'react';
import '../AuthFormsStyle.scss';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Form, Formik } from 'formik';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import useSimpleLoginHooks from './hooks/useSimpleLoginHooks';
import { initailValues, userLoginSchema } from './schema';
import SocialAuthButtons from '../SocialButtons/SocialAuthButtons';

const Login = () => {
  const { handleLoginSubmit, changeModal, loading } = useSimpleLoginHooks();
  const { t } = useTranslation();

  return (
    <Box className="auth-form-box auth-login-form-box">
      <Formik
        enableReinitialize
        initialValues={initailValues}
        validationSchema={userLoginSchema}
        onSubmit={handleLoginSubmit}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            <CustomTextField
              inputType="textField"
              placeholder="Enter your email"
              inputLabel="Email"
              name="userNameOrEmail"
              // value={values?.userNameOrEmail}
              // onChange={handleChange}
              // onBlur={handleBlur}
            />

            <CustomTextField
              inputType="passwordField"
              placeholder="Enter password"
              inputLabel="Password"
              name="password"
              value={values?.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <Box className="btn-box">
              {/* <Typography sx={{ color: 'red', textAlign: 'center', fontSize: '1.5rem' }}>
                {t('invalidCredentials')}
              </Typography> */}
              <CustomButton buttonType="primary" type="submit" fullWidth disabled={loading}>
                {t('LOGIN')}
              </CustomButton>
            </Box>
          </Form>
        )}
      </Formik>
      {/* <SocialAuthButtons/> */}

      <Box className="auth-form-box">
        <Box className="or-text-box">
          <Typography component="span">Or continue with</Typography>
        </Box>

        <SocialAuthButtons />

        <Stack
          direction="row"
          sx={{
            justifyContent: 'center',
          }}
        >
          <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('ForgotPassword')}>
            Forgot Password
          </CustomButton>
        </Stack>

        <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap' }} className="form-switch-box">
          <Typography component="p" className="label-text">
            Don’t have an account?
          </Typography>
          <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Register')}>
            Register an Account
          </CustomButton>
        </Stack>
      </Box>
    </Box>
  );
};

export default Login;
