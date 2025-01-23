import React, { useState } from 'react';
import './AuthFormsStyle.scss';
import { Box, Divider, LinearProgress, Typography } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import SocialAuthButtons from './SocialAuthButtons';
import ChevronLeftIcon from '../../../assets/icons/Chevron-Left';
import CustomTextField from '../CustomTextField/CustomTextField';

const RegisterForm = () => {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
  ];

  const [selectedValue, setSelectedValue] = useState('english');

  const handleSelectChange = (event) => {
    setSelectedValue(event.target.value);
  };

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
        </>
      )}
    </Box>
  );
};

export default RegisterForm;
