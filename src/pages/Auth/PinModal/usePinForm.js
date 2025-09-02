/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable array-bracket-spacing */
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { codeVerificationStart, resendOTPStart } from '../../../redux-saga/auth/auth.redux';

const usePinForm = (pinEle) => {
  const dispatch = useDispatch();
  const pinLength = 6;
  const countdownLength = 60;
  const otpExpirationTime = 900;
  const { verificationMessage, verificationDetails, codeVerificationLoading, resendOTPLoading, resendOTPSuccess } =
    useSelector((state) => state.auth);
  const [pin, setPin] = useState('');
  const [index, setIndex] = useState(0);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(countdownLength);
  const [isOtpExpired, setIsOtpExpired] = useState(false);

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

    const expirationTimer = setTimeout(() => {
      setIsOtpExpired(true);
    }, otpExpirationTime * 1000);

    return () => clearTimeout(expirationTimer);
  }, [resendOTPSuccess]);

  const handleVerification = () => {
    if (isOtpExpired) {
      return;
    }
    if (pin?.length === pinLength) {
      dispatch(
        codeVerificationStart({
          // userId: verificationDetails?.userId,
          // code: pin,
          otpCode: Number(pin),
        })
      );
    } else {
      // notify('ERROR', 'Please enter a valid pin!');
    }
  };

  const handleResendOTP = () => {
    if (pinEle.current) {
      pinEle.current.clear();
    }
    dispatch(
      resendOTPStart({
        userId: verificationDetails?.userId,
      })
    );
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
  };
};

export default usePinForm;
