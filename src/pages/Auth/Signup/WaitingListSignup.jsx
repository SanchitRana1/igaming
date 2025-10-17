import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import useStepHook from './hooks/useStepHook';
import useSignupHook from './hooks/useSignupHook';
import WaitListStep from './components/WaitListStep';
import AuthFormWrapper from '../style';
// import { useTranslation } from 'react-i18next';
// import { v4 as uuidv4 } from 'uuid';
// import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import BasicStep from './components/BasicStep';
// import ChevronLeftIcon from '../../../assets/icons/Chevron-Left';

const stepComponents = [WaitListStep];

const WaitingListSignup = ({ userData }) => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { t } = useTranslation();
  const { changeModal, activeModal } = useSignupHook();

  const { step, handleNext, handleBack } = useStepHook();
  const CurrentStep = stepComponents[step - 1];

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box waiting-list-register-form-box">
        {isLoggedIn && userData && !userData?.emailVerified ? (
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

            <>
              {/* <Box className="form-stepper-progress-bar-box">
            {totalSteps.map((_, index) => (
              <LinearProgress key={uuidv4()} variant="determinate" value={step > index ? 100 : 0} />
            ))}
          </Box> */}

              {/* <Box className="form-stepper-box">
            {step > 1 && (
              <CustomButton buttonType="textButton" startIcon={<ChevronLeftIcon />} onClick={handleBack}>
                {t('back')}
              </CustomButton>
            )}
            <Typography variant="h6" className="para-text para-text-grey" sx={{ ml: 'auto !important' }}>
              {t('stepCount', { count: `${step} / ${totalSteps.length}` })}
            </Typography>
          </Box> */}

              {CurrentStep && <CurrentStep handleNext={handleNext} handleBack={handleBack} />}
            </>
          </>
        )}
      </Box>
    </AuthFormWrapper>
  );
};

export default WaitingListSignup;
