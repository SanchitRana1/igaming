/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable array-bracket-spacing */
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { codeVerificationStart, resendOTPStart } from '../../../redux-saga/auth/auth.redux';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '../../../translation';

const usePinForm = (pinEle) => {
  const dispatch = useDispatch();
  const pinLength = 6;
  const countdownLength = 60;
  const otpExpirationTime = 900;
  const {
    verificationMessage,
    verificationDetails,
    codeVerificationLoading,
    resendOTPLoading,
    resendOTPSuccess,
    modalContent,
  } = useSelector((state) => state.auth);
  const [pin, setPin] = useState('');
  const [index, setIndex] = useState(0);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(countdownLength);
  const [isOtpExpired, setIsOtpExpired] = useState(false);
  const [otpExpiration, setOtpExpiration] = useState(otpExpirationTime);

  useEffect(() => {
    let timer = null;
    if (resendOTPSuccess) {
      timer = setTimeout(() => {
        setResendDisabled(false);
        setCountdown(countdownLength);
      }, countdown * 1000);
    }
    return () => clearTimeout(timer);
  }, [resendOTPSuccess, countdown, pinEle]);
  useEffect(() => {
    setIsOtpExpired(false);
    setOtpExpiration(otpExpirationTime);

    const expirationTimer = setInterval(() => {
      setOtpExpiration((prev) => {
        if (prev <= 1) {
          setIsOtpExpired(true);
          clearInterval(expirationTimer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(expirationTimer);
  }, [resendOTPSuccess]);

  const handleVerification = () => {
    if (isOtpExpired) {
      openErrorToaster({ message: 'Your OTP has expired. Please request a new one.' });
      return;
    }

    if (!pin || pin.trim() === '') {
      openErrorToaster({ message: 'Please enter the verification code.' });
      return;
    }

    if (pin.length !== pinLength) {
      openErrorToaster({ message: `Please enter a valid ${pinLength}-digit verification code.` });
      return;
    }

    let params = {};
    const context = modalContent === 'confirmPinForm' ? 'twoFactor' : 'login';
    if (context === 'login') {
      params = {
        otpCode: Number(pin),
        userId: verificationDetails,
        context,
      };
    } else {
      params = {
        otpCode: Number(pin),
        context,
      };
    }
    dispatch(codeVerificationStart(params));
  };

  const handleResendOTP = () => {
    const context = modalContent === 'confirmPinForm' ? 'twoFactor' : 'login';
    if (pinEle.current) {
      pinEle.current.clear();
    }
    if (context === 'login') {
      dispatch(
        resendOTPStart({
          userId: verificationDetails,
          context,
        })
      );
    } else {
      dispatch(
        resendOTPStart({
          userId: verificationDetails,
          context,
        })
      );
    }
  };

  const handleResendClick = () => {
    if (!resendDisabled) {
      setResendDisabled(true);
      let timerCountdown = countdownLength;
      setCountdown(timerCountdown);
      const timer = setInterval(() => {
        timerCountdown -= 1;
        setCountdown(timerCountdown);
        if (timerCountdown <= 0) {
          clearInterval(timer);
        }
      }, 1000);
      handleResendOTP();
    }
  };

  const formatExpirationTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return {
    codeVerificationLoading,
    handleVerification,
    pin,
    setPin,
    index,
    setIndex,
    pinLength,
    verificationMessage,
    handleResendClick,
    resendOTPLoading,
    resendDisabled,
    countdown,
    isOtpExpired,
    otpExpiration,
    formatExpirationTime,
  };
};

export default usePinForm;
