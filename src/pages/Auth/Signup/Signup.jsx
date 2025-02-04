import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import useStepHook from './hooks/useStepHook';
import BasicStep from './components/BasicStep';
import AuthStep from './components/AuthStep';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import ChevronLeftIcon from '../../../assets/icons/Chevron-Left';
import RegistrationMessage from './components/RegistrationMessage';
import useSignupHook from './hooks/useSignupHook';
import AuthFormWrapper from '../style';

const stepComponents = [BasicStep, AuthStep];

const Signup = () => {
  const { step, totalSteps, handleNext, handleBack } = useStepHook();
  const { success } = useSignupHook();
  const CurrentStep = stepComponents[step - 1];
  const { t } = useTranslation();

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-register-form-box">
        {success?.isRegistered ? (
          <RegistrationMessage />
        ) : (
          <>
            <Box className="form-stepper-progress-bar-box">
              {totalSteps.map((_, index) => (
                <LinearProgress key={uuidv4()} variant="determinate" value={step > index ? 100 : 0} />
              ))}
            </Box>

            <Box className="form-stepper-box">
              {step > 1 && (
                <CustomButton buttonType="textButton" startIcon={<ChevronLeftIcon />} onClick={handleBack}>
                  {t('back')}
                </CustomButton>
              )}
              <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
                {t('stepCount', { count: `${step} / ${totalSteps.length}` })}
              </Typography>
            </Box>

            {CurrentStep && <CurrentStep handleNext={handleNext} handleBack={handleBack} />}
          </>
        )}
      </Box>
    </AuthFormWrapper>
  );
};

export default Signup;
