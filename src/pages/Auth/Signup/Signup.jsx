import React from 'react';
import '../AuthFormsStyle.scss';
import { Box, Divider, LinearProgress, Stack, Typography } from '@mui/material';
import { Form, Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import SocialAuthButtons from '../SocialButtons/SocialAuthButtons';
import ChevronLeftIcon from '../../../assets/icons/Chevron-Left';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import useStepHook from './hooks/useStepHook';
import useLanguageHook from './hooks/useLanguageHook';
import useSignupHook from './hooks/useSignupHook';
import { initailValues, userSignupSchema } from './schema';

const Signup = () => {
  const { step, handleNext, handleBack } = useStepHook();
  const { t } = useTranslation();
  const { languageOptions, selectedValue, handleSelectChange } = useLanguageHook();
  const { changeModal, handleSignupSubmit, signupLoading } = useSignupHook();
  return (
    <Box className="auth-form-box auth-register-form-box">
      <Box className="form-stepper-progress-bar-box">
        <LinearProgress variant="determinate" value={step >= 1 ? 100 : 0} />
        <LinearProgress variant="determinate" value={step === 2 ? 100 : 0} />
      </Box>

      {step < 2 ? (
        <Box className="form-stepper-box">
          <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
            {t('stepCount', { count: `1 / 2` })}
          </Typography>
        </Box>
      ) : null}

      <Formik
        enableReinitialize
        initialValues={initailValues}
        validationSchema={userSignupSchema}
        onSubmit={handleSignupSubmit}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form autoComplete="off">
            {step > 1 && (
              <Box className="form-stepper-box">
                <CustomButton buttonType="textButton" startIcon={<ChevronLeftIcon />} onClick={handleBack}>
                  {t('back')}
                </CustomButton>
                <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
                  {t('stepCount', { count: `2 / 2` })}
                </Typography>
              </Box>
            )}

            {step === 1 ? (
              <>
                <Box className="text-box">
                  <Typography variant="h5" className="title-text">
                    {t('selectYourPreferredLanguage')}
                  </Typography>
                  <Typography component="p" className="para-text">
                    {t('stakeAvailableSeveralLanguages')}
                  </Typography>
                </Box>

                <CustomTextField
                  inputType="selectField"
                  value={selectedValue}
                  defaultValue={selectedValue[0]}
                  onChange={handleSelectChange}
                  options={languageOptions}
                  name="selectedLanguage"
                />

                <Box className="btn-box">
                  <CustomButton buttonType="primary" fullWidth onClick={handleNext}>
                    {t('confirm')}
                  </CustomButton>
                </Box>
              </>
            ) : (
              <>
                <CustomTextField
                  inputType="textField"
                  placeholder={t('enterText', { name: t('username') })}
                  inputLabel={t('username')}
                  name="username"
                  value={values?.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <CustomTextField
                  inputType="textField"
                  placeholder={t('enterText', { name: t('email') })}
                  inputLabel={t('email')}
                  name="email"
                  value={values?.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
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
                  checkboxLabel="I agree to the collection of information in cookies, I agree with Privacy Policy and with Terms of Use, Gambling isn't forbidden by my local authorities and I'm at least 18 years old."
                />

                <Box className="btn-box">
                  <CustomButton buttonType="primary" type="submit" fullWidth disabled={signupLoading}>
                    {t('register')}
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
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'center', flexWrap: 'wrap' }}
                    className="form-switch-box"
                  >
                    <Typography component="p" className="label-text">
                      {t('alreadyHaveAccount')}
                    </Typography>
                    <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Login')}>
                      {t('login')}
                    </CustomButton>
                  </Stack>
                </Box>
              </>
            )}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default Signup;
