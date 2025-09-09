/* eslint-disable template-curly-spacing */
/* eslint-disable no-unused-vars */
import React, { useRef } from 'react';
import { useTheme } from '@emotion/react';
import { useTranslation } from 'react-i18next';
import { Box, CircularProgress, Grid, Stack, Typography } from '@mui/material';
// import { LoginFormWrapper, SubmitLoaderWrapper } from '../style';
// import { CustomMainButton } from '../../../common-ui/CustomButtons/CustomButton';
import PinInput from 'react-pin-input';
import usePinForm from './usePinForm';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import RecycleIcon from '../../../assets/icons/Recycle';
import AuthFormWrapper from '../style';

const PinForm = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const pinEle = useRef();
  const {
    handleVerification,
    codeVerificationLoading,
    setPin,
    setIndex,
    pinLength,
    verificationMessage,
    handleResendClick,
    resendOTPLoading,
    resendDisabled,
    countdown,
    otpExpiration,
    isOtpExpired,
    formatExpirationTime,
  } = usePinForm(pinEle);

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-otp-form-box">
        <Box className="otp-banner-wrap">
          {/* <Box className="brand-logo-box">
            <img src="/assets/images/stock-images/brand-logo-white.webp" alt="Brand Logo" />
          </Box> */}
        </Box>

        <Box className="text-box">
          <Typography variant="h6" className="title-text">
            {t('Please enter your verification code')}
          </Typography>
          <Typography variant="body1" className="para-text para-text-grey">
            {/* {verificationMessage} */}
            We’ve sent a verification code to your email, <br /> please enter the code below to continue.
          </Typography>

          {!isOtpExpired ? (
            <Typography variant="body2" className="para-text">
              OTP expires in: {formatExpirationTime(otpExpiration)}
            </Typography>
          ) : (
            <Typography variant="body2" className="para-text">
              OTP has expired. Please request a new one.
            </Typography>
          )}
        </Box>

        <Box className="otp-input-box">
          <PinInput
            length={pinLength}
            initialValue=""
            // secret
            // secretDelay={100}
            onChange={(value, index) => {
              setPin(value);
              setIndex(index);
            }}
            type="numeric"
            inputMode="number"
            onComplete={(value, index) => {
              setPin(value);
              setIndex(index);
            }}
            autoSelect
            regexCriteria={/^[ A-Za-z0-9_@./#&+-]*$/}
            ref={pinEle}
          />
        </Box>

        <Box className="btn-box">
          <CustomButton
            CustomButton
            buttonType="primary"
            disabled={codeVerificationLoading || isOtpExpired}
            fullWidth
            onClick={() => handleVerification()}
          >
            {!codeVerificationLoading ? t('Verify OTP') : <CircularProgress />}
          </CustomButton>
        </Box>

        {isOtpExpired ? (
          <Stack className="form-switch-box">
            <Typography component="p" className="label-text" sx={{ color: 'error.main' }}>
              Your OTP has expired.
            </Typography>
            <CustomButton buttonType="textButton" onClick={handleResendClick}>
              {!resendOTPLoading ? t('Request New OTP') : <CircularProgress />}
            </CustomButton>
          </Stack>
        ) : !resendDisabled ? (
          <Stack className="form-switch-box">
            <RecycleIcon />

            <Typography component="p" className="label-text">
              It you didn’t receive the email,
            </Typography>

            <CustomButton buttonType="textButton" onClick={handleResendClick}>
              {!resendOTPLoading ? t('Resend OTP') : <CircularProgress />}
            </CustomButton>

            <Typography component="p" className="label-text">
              to resend it
            </Typography>
          </Stack>
        ) : (
          <Stack className="form-switch-box">
            <Typography component="p" className="label-text">
              Resend OTP in:{' '}
              <Typography
                component="span"
                sx={{ minWidth: '1.25rem', fontVariantNumeric: 'tabular-nums', display: 'inline-block' }}
              >
                {countdown}
              </Typography>
            </Typography>
          </Stack>
        )}
      </Box>
    </AuthFormWrapper>
  );
};

export default PinForm;
