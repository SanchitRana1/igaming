import React from 'react';
import '../AuthFormsStyle.scss';
import { Box, Divider, LinearProgress, Stack, Typography } from '@mui/material';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import SocialAuthButtons from '../SocialButtons/SocialAuthButtons';
import ChevronLeftIcon from '../../../assets/icons/Chevron-Left';
import CustomTextField from '../../../components/Common_UI/CustomTextField/CustomTextField';
import useStepHook from './hooks/useStepHook';
import useLanguageHook from './hooks/useLanguageHook';
import useSignupHook from './hooks/useSignupHook';

const Signup = () => {
  const { step, handleNext, handleBack } = useStepHook();
  const { languageOptions, selectedValue, handleSelectChange } = useLanguageHook();
  const { changeModal } = useSignupHook();
  return (
    <Box className="auth-form-box auth-register-form-box">
      <Box className="form-stepper-progress-bar-box">
        <LinearProgress variant="determinate" value={step >= 1 ? 100 : 0} />
        <LinearProgress variant="determinate" value={step === 2 ? 100 : 0} />
      </Box>

      {step < 2 ? (
        <Box className="form-stepper-box">
          <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
            Step 1 / 2
          </Typography>
        </Box>
      ) : null}

      {step > 1 && (
        <Box className="form-stepper-box">
          <CustomButton buttonType="textButton" startIcon={<ChevronLeftIcon />} onClick={handleBack}>
            Back
          </CustomButton>
          <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
            Step 2 / 2
          </Typography>
        </Box>
      )}

      {step === 1 ? (
        <>
          <Box className="text-box">
            <Typography variant="h5" className="title-text">
              Select your preferred language
            </Typography>
            <Typography component="p" className="para-text">
              Stake is available is several languages. Feel free to personalize your language across our site from the
              options below.
            </Typography>
          </Box>

          <CustomTextField
            inputType="selectField"
            value={selectedValue}
            defaultValue={selectedValue[0]}
            onChange={handleSelectChange}
            options={languageOptions}
          />

          <Box className="btn-box">
            <CustomButton buttonType="primary" fullWidth onClick={handleNext}>
              Confirm
            </CustomButton>
          </Box>
        </>
      ) : (
        <>
          <CustomTextField inputType="textField" placeholder="Enter your username" inputLabel="Username" />
          <CustomTextField inputType="textField" placeholder="Enter your email" inputLabel="Email" />
          <CustomTextField inputType="passwordField" placeholder="Enter password" inputLabel="Password" />

          <CustomTextField
            inputType="checkboxField"
            checkboxLabel="I agree to the collection of information in cookies, I agree with Privacy Policy and with Terms of Use, Gambling isn't forbidden by my local authorities and I'm at least 18 years old."
          />

          <Box className="btn-box">
            <CustomButton buttonType="primary" fullWidth>
              Register
            </CustomButton>
          </Box>

          <Box className="or-text-box">
            <Divider className="horizontal-line" />
            <Typography component="span" className="text">
              Or continue with
            </Typography>
            <Divider className="horizontal-line" />
          </Box>

          <SocialAuthButtons />

          <Box className="auth-form-box">
            <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap' }} className="form-switch-box">
              <Typography component="p" className="label-text">
                Already have an account?
              </Typography>
              <CustomButton buttonType="textButton" fullWidth={false} onClick={() => changeModal('Login')}>
                Login
              </CustomButton>
            </Stack>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Signup;
