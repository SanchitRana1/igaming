import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupStart, setModalContent } from '@reduxSaga/auth/auth.redux';

const useSignupHook = () => {
  const dispatch = useDispatch();
  const { signupLoading, basicFormData, signupData } = useSelector((state) => state.auth);
  const [captcha, setCaptcha] = useState(null);
  const [resetCaptchaTrigger, setResetCaptchaTrigger] = useState(false);
  const [error, setError] = useState({
    captchaError: false,
    isCaptchaNotValidated: false,
    userNameExist: false,
    emailExist: false,
    resolveErrorFirst: false,
  });
  const [success, setSuccess] = useState({
    isRegistered: false,
  });

  const encodePassword = (password) => {
    if (typeof window !== 'undefined') {
      return btoa(password);
    }
    return Buffer.from(password).toString('base64');
  };

  const handleSignupSubmit = (values) => {
    if (error?.userNameExist || error?.emailExist) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: true }));
      return;
    }

    if (!captcha) {
      setError((prevError) => ({ ...prevError, captchaError: true }));
      return;
    }

    if (error.resolveErrorFirst) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: false }));
    }
    if (error.isCaptchaNotValidated) {
      setError((prevError) => ({ ...prevError, isCaptchaNotValidated: false }));
    }

    const payload = {
      ...values,
      password: encodePassword(values?.password),
      captcha,
      ...basicFormData,
    };

    delete payload.termsAndCondition;

    dispatch(signupStart(payload));
    setResetCaptchaTrigger((prev) => !prev);
  };

  const changeModal = (content) => {
    dispatch(setModalContent(content));
  };

  useEffect(() => {
    if (captcha) {
      setError((prevError) => ({
        ...prevError,
        captchaError: false,
        isCaptchaNotValidated: false,
      }));
    }
  }, [captcha]);

  useEffect(() => {
    if (signupData) {
      if (signupData?.message === 'Username already exist') {
        setError((prevError) => ({ ...prevError, userNameExist: true }));
      }
      if (signupData?.message === 'Email already exist') {
        setError((prevError) => ({ ...prevError, emailExist: true }));
      }
      if (signupData?.message === 'CAPTCHA verification failed. Please try again.') {
        setError((prevError) => ({ ...prevError, isCaptchaNotValidated: true }));
      }
      if (signupData?.isUserSignup) {
        setSuccess({ ...error, isRegistered: true });
      }
      if (captcha) {
        setResetCaptchaTrigger((prev) => !prev);
      }
    }
  }, [signupData, captcha, error]);

  useEffect(() => {
    if (error?.userNameExist && error?.emailExist && error?.captcha) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: false }));
    }
  }, [error]);

  return {
    handleSignupSubmit,
    signupLoading,
    changeModal,
    captcha,
    setCaptcha,
    resetCaptchaTrigger,
    error,
    setError,
    success,
  };
};

export default useSignupHook;
