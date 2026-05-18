import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupStart, setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { getQueryParam } from '../../../../helpers/helper';

const useSignupHook = () => {
  const dispatch = useDispatch();
  const { signupLoading, basicFormData, signupData, isLoggedIn, modalContent, isWaitlist } = useSelector(
    (state) => state.auth
  ); // get modalContent
  const [captcha, setCaptcha] = useState(null);
  const [resetCaptchaTrigger, setResetCaptchaTrigger] = useState(false);
  const [btag] = useState(getQueryParam('btag'));
  const [cxd] = useState(getQueryParam('cxd'));

  const [error, setError] = useState({
    captchaError: false,
    isCaptchaNotValidated: false,
    userNameExist: false,
    emailExist: false,
    resolveErrorFirst: false,
  });
  const [success, setSuccess] = useState({ isRegistered: false });

  // Set default modal to 'Register' if modalContent is empty
  useEffect(() => {
    if (!modalContent) {
      dispatch(setModalContent('Register'));
    }
  }, []);

  const encodePassword = (password) => {
    if (typeof window !== 'undefined') {
      return btoa(password);
    }
    return Buffer.from(password).toString('base64');
  };

  const handleSignupSubmit = (values) => {
    const hasFieldErrors = error.userNameExist || error.emailExist;
    if (hasFieldErrors) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: true }));
      return;
    }

    if (!captcha) {
      setError((prevError) => ({ ...prevError, captchaError: true }));
      return;
    }

    setError((prevError) => ({
      ...prevError,
      resolveErrorFirst: false,
      isCaptchaNotValidated: false,
    }));

    const payload = {
      ...values,
      ...(btag ? { btag } : {}),
      ...(cxd ? { cxd } : {}),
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

  const handleJoinWaitlist = (values) => {
    const hasFieldErrors = error.userNameExist || error.emailExist;
    if (hasFieldErrors) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: true }));
      return;
    }
    setError((prevError) => ({
      ...prevError,
      resolveErrorFirst: false,
    }));

    const payload = {
      ...values,
      ...(btag ? { btag } : {}),
      ...(cxd ? { cxd } : {}),
      password: encodePassword(values?.password),
      ...basicFormData,
      isWaitlist: isWaitlist && 'true',
      referralCode: values?.referralCode?.toLowerCase(),
    };

    delete payload.termsAndCondition;
    // console.log("Payload", payload)

    dispatch(signupStart(payload));
    // changeModal('WaitingListJoined')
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
    if (!signupData) return;

    setError((prevError) => ({
      ...prevError,
      userNameExist: signupData?.message === 'Username already exist',
      emailExist: signupData?.message === 'Email already exist',
      isCaptchaNotValidated: signupData?.message === 'CAPTCHA verification failed. Please try again.',
      resolveErrorFirst: !!(
        signupData?.message &&
        (signupData?.message?.includes('exist') || signupData?.message?.includes('failed'))
      ),
    }));

    setSuccess((prevSuccess) => {
      if (!prevSuccess.isRegistered && signupData.isUserSignup) {
        return { ...prevSuccess, isRegistered: true };
      }
      return prevSuccess;
    });

    if (signupData.isUserSignup) {
      setResetCaptchaTrigger((prev) => !prev);
    }
  }, [signupData]);

  useEffect(() => {
    if (error.userNameExist || error.emailExist || error.captchaError) {
      setError((prevError) => ({ ...prevError, resolveErrorFirst: false }));
    }
  }, [error]);

  useEffect(() => {
    if (signupData?.isUserSignup && isLoggedIn && !isWaitlist) {
      dispatch(setModalContent('Welcome'));
      dispatch(setOpenAuthPopup(true));
    }
  }, [signupData?.isUserSignup]);

  return {
    handleSignupSubmit,
    handleJoinWaitlist,
    signupLoading,
    changeModal,
    captcha,
    setCaptcha,
    resetCaptchaTrigger,
    error,
    setError,
    success,
    activeModal: modalContent, // expose active modal
  };
};

export default useSignupHook;
