import React, { useEffect, useRef, useState } from 'react';
// import { PropTypes } from 'prop-types';
import { Buffer } from 'buffer';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik } from 'formik';
import { StepLabel, Box, Step, Stepper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import { checkIsEmailUnique } from 'network/services/auth.service';
import toast, { openErrorToaster } from 'helpers/toaster.helpers';
import { formatDateMDY } from 'utils/helper';
// import { browserFingerPrint } from 'utils/browserFingerprint';
// import { getItem } from 'helpers/localstorage.helpers';
// import { isValidImage } from 'utils/validate';
// import { getTranslation } from 'helpers/translations.helpers';
import { getErrorMessageObj } from 'SportsBookNode/utils/common/functions';
// import { initial } from 'lodash';
import { getCountryStart } from '../../redux-saga/redux/userProfile/index';
import AuthStep from './SignupWizard/AuthStep';
import BasicStep from './SignupWizard/BasicStep';
import { userSigninSchema } from './schema';
import { getUserRegistrationFieldStart, getUserSignUpStart, setShowUserSignupPopup } from '../../redux-saga/redux/signup/index';
import axiosClient from '../../redux-saga/services/index';
import './signup.scss'

const Signup = () => {
  const formik = useRef();
  const { regFields } = useSelector((state) => state.sportbook.signup);
  const { settingData } = useSelector((state) => state.general);
  const { t, i18n } = useTranslation();
  const [isFinalStep, setIsFinalStep] = useState(false);
  const [isCheckLoading, setIsCheckLoading] = useState(false);
  const [captchaError, setCaptchaError] = useState('');
  const [isPassValid, setIsPassValid] = useState(false);
  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const recaptcha = useRef();
  const [acceptConditions, setAcceptConditions] = useState({
    privacyPolicy: false,
    termsAndConditions: true,
    newsLetter: true,
    sms: true,
  });

  const dispatch = useDispatch();
  
  const InitialStepHandler = async (form) => {
    setIsCheckLoading(false);
    if (isFinalStep) {
      setIsFinalStep((val) => !val);
      return;
    }

    if (!form.privacyPolicy) {
      openErrorToaster({ message: `${t('pleaseAccept')} ${t('acceptPrivacyPolicy')} ${t('beforeNextStep')}` });
      return
    }
  
    setIsCheckLoading(true)
    if (regFields?.email !== 0 || regFields?.username !== 0 || regFields?.referralCode !== 0) {
      try {
        const res = await axiosClient
          .get("/user/check-user", {
            params: {
              email: form.email,
              username: form.username,
              referralCode: form?.referralCode
            }
          })
          .then(({ data }) => data)
          .catch((error) => getErrorMessageObj(error));
        setIsFinalStep(
          !!res?.error
        );

        if (res?.error)
          openErrorToaster({
            message: res?.error,
          });
      } catch (error) {
        setIsCheckLoading(false);
        return;
      }
    }
    // const formikErrors = formik.current.errors;
    const formikValues = formik.current.values;

    if (
      (regFields?.email !== 0 && formikValues.email.length <= 0) ||
      (regFields?.username !== 0 && formikValues.username.length <= 0) ||
      (regFields?.password !== 0 && formikValues.password.length <= 0)
      ||
      (
        formikValues.confirmPassword.length <= 0)
    ) {
      formik?.current?.setFieldTouched('email', true);
      formik?.current?.setFieldTouched('username', true);
      formik?.current?.setFieldTouched('password', true);
      formik?.current?.setFieldTouched('confirmPassword', true);
      return;
    }

    // if (
    //   !isFinalStep &&
    //   (formikErrors.email ||
    //     formikErrors.username ||
    //     formikErrors.password
    //     // ||
    //     // formikErrors.confirmPassword
    //   )
    // ) {
    // if (
    //   formikValues.password
    //   // &&
    //   // formikValues?.confirmPassword &&
    //   // formikValues.password !== formikValues.confirmPassword
    // ) {
    //   toast(t('matchPassword'), 'error');
    // } else toast(t('fillAllFields'), 'error');
    // return;
    // }
    // let toastMessage = `${t('pleaseAccept')}`;

    // if (!acceptConditions.privacyPolicy) {
    //   toast(`${t('acceptPrivacyPolicy')} ${t('beforeNextStep')}`, 'error');
    //   return
    // }
    // if (!acceptConditions.termsAndConditions) {
    //   toastMessage += ` ${t('acceptTerms')}`;
    // }

    // let modeOfCommShouldValidate = false;

    // if (regFields?.sms === 2 || regFields?.newsLetter === 2) {
    //   modeOfCommShouldValidate = true;
    // }

    // if (
    //   modeOfCommShouldValidate &&
    //   !(acceptConditions?.newsLetter || acceptConditions?.sms)
    // ) {
    //   if (
    //     acceptConditions.termsAndConditions &&
    //     acceptConditions.privacyPolicy
    //   ) {
    //     toastMessage += `${t('modeOfComm')}`.replace('and', '');
    //   } else {
    //     toastMessage += ` ${t('modeOfComm')}`;
    //   }
    // } else {
    //   modeOfCommShouldValidate = false;
    // }

    // if (
    //   !acceptConditions.privacyPolicy ||
    //   !acceptConditions.termsAndConditions
    //   // ||
    //   // modeOfCommShouldValidate
    // ) {
    //   toast(`${toastMessage} ${t('beforeNextStep')}`, 'error');
    //   return;
    // }
    setIsFinalStep((val) => !val);
    setIsCheckLoading(false);
  };

  const arr =
    regFields &&
    Object.keys(regFields)
      .map((keyName) => regFields[keyName] !== false && keyName)
      .filter((ele) => ele !== false && ele);

  const initialState =
    arr &&
    arr.reduce((accumulator, currentValue) => {
      accumulator[currentValue] = '';
      return accumulator;
    }, {});

  const signUpHandler = (intState) => {

    dispatch(getUserSignUpStart({
      userDetails: intState
    }
    ))
    // dispatch(
    // 	userSignUp({
    // 		userDetails: intState,
    // 		setShowVerifyEmailPopup,
    // 		setIsSignupLoading,
    // 	})
    // );
  };
  const handleSubmitValidate = (formValues) => {
    const captcha = recaptcha.current.getValue();

    if (captchaError || !captcha) {
      openErrorToaster({ message: 'Please verify the reCAPTCHA!' });
      return
    }
    setIsSignupLoading(true);
    if (!isFinalStep) {
      return
    }
    // eslint-disable-next-line no-restricted-syntax
    for (const k in initialState) {
      if (k === 'newsLetter') {
        initialState[k] = formValues[k] ? 'true' : 'false';
      } else if (k === 'sms') {
        initialState[k] = formValues[k] ? 'true' : 'false';
      } else {
        initialState[k] = formValues[k];
      }
    }
    if (regFields.phone) {
      initialState.phoneCode = formValues.phoneCode;
    }
    if (regFields.referralCode) {
      initialState.referralCode = formValues.referralCode;
    }
    if (regFields.address) {
      initialState.city = formValues.city.trim();
      initialState.zipCode = formValues.zipCode.toString();
    }
    // eslint-disable-next-line no-restricted-syntax
    for (const k in initialState) {
      if (
        regFields[k] === 0 ||
        initialState[k] === '' ||
        initialState[k] === null
      ) {
        delete initialState[k];
      }
    }
    const encryptedPass = Buffer.from(initialState.password).toString('base64');
    initialState.countryCode = formValues.countryCode
    initialState.newsLetter = acceptConditions.newsLetter.toString();
    initialState.sms = acceptConditions.sms.toString();
    initialState.password = encryptedPass;
    initialState.captcha = captcha
    if (initialState.confirmPassword) {
      initialState.confirmPassword = encryptedPass;
    }
    if (initialState.dateOfBirth) {
      initialState.dateOfBirth = formatDateMDY(initialState.dateOfBirth);
    }
    // initialState.uniqueKey = browserFingerPrint();
    if (regFields.phone === 2 && !isPassValid) {
      toast(t('enterValidPhone'), 'error');
    } else {
      signUpHandler(initialState);
    }
  };

  const previousPage = () => {
    setIsFinalStep(false);
  };

  const modalCloseHandler = () => {
    dispatch(setShowUserSignupPopup(false));
  };

  useEffect(() => {
    dispatch(getUserRegistrationFieldStart())
  }, []);

  useEffect(() => {
    dispatch(getCountryStart());
  }, [dispatch]);

  const isRequired = (fieldName) => fieldName === 2;

  return (
    <div
      className="modal fade show d-block text-white"
      style={{ display: 'block' }}
      id="popup_modal"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div
          role="presentation"
          className="modal-content login-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-body p-0">
            <button
              aria-label="close button"
              type="button"
              style={{ float: 'right' }}
              className="btn-close btn-close-white me-2 mt-2"
              onClick={() => modalCloseHandler()}
            />
            <div className="row px-2">
              <div className="col-lg-12 col-12">
                <div className="auth-form-wrap">
                  <div className="auth-logo">
                    <img
                      className="brand-logo-size"
                      style={{maxHeight:'45px', maxWidth:'auto'}}
                      src={
                        settingData?.siteInformation?.logo
                          ? settingData.siteInformation.logo
                          : '/images/betskilogo.png'  // logo here
                      }
                      alt="Brand Logo"
                    />
                    <Typography variant="h5" className="modal-title">
                      <span style={{ color: 'white' }}>
                        {t('signinSignup')}
                      </span>
                    </Typography>
                  </div>
                  <div className="register-wrap ">
                    <Box
                      sx={{
                        width: '100%',
                        marginBottom: '1.5rem',
                        color: 'text.primary',
                      }}
                    >
                      <Stepper
                        activeStep={isFinalStep ? 1 : 0}
                        alternativeLabel
                      >
                        <Step key={t('signupLoginDetails')}>
                          <StepLabel>
                            <span style={{ color: 'white' }}>
                              {t('signupLoginDetails')}
                            </span>
                          </StepLabel>
                        </Step>
                        <Step key={t('signupPersonalDetails')}>
                          <StepLabel>
                            <span style={{ color: 'white' }}>
                              {t('signupPersonalDetails')}
                            </span>
                          </StepLabel>
                        </Step>
                      </Stepper>
                    </Box>

                    <Formik
                      enableReinitialize={() =>
                        i18n.on('languageChanged', () => true)
                      }
                      innerRef={formik}
                      initialValues={{
                        email: '',
                        password: '',
                        username: '',
                        firstName: '',
                        referralCode: '',
                        lastName: '',
                        phone: null,
                        phoneCode: '',
                        dateOfBirth: `01/01/${new Date().getFullYear() - 18}`,

                        address: '',
                        confirmPassword: '',
                        countryCode: '',
                        currencyCode: '',
                        gender: '',
                        nationality: '',
                        preferredLanguage: 'EN',
                        // newsLetter: '',
                        // sms: '',
                        zipCode: '',
                        city: '',
                        privacyPolicy: false
                      }}
                      validationSchema={userSigninSchema(regFields, t)}
                      validateOnMount
                      validateOnBlur
                      validateOnChange
                      onSubmit={(formValues) =>
                        handleSubmitValidate(formValues)
                      }
                    >
                      {({
                        values,
                        handleBlur,
                        handleChange,
                        handleSubmit,
                        errors,
                        touched,
                        setFieldValue,
                        setFieldTouched,
                      }) => (
                        <Form autoComplete="off">
                          {!isFinalStep && (
                            <AuthStep
                              values={values}
                              handleBlur={handleBlur}
                              handleChange={handleChange}
                              handleSubmit={InitialStepHandler}
                              errors={errors}
                              touched={touched}
                              setFieldValue={setFieldValue}
                              isRequired={isRequired}
                              acceptConditions={acceptConditions}
                              setAcceptConditions={setAcceptConditions}
                              isCheckLoading={isCheckLoading}
                              recaptcha={recaptcha}
                              setCaptchaError={setCaptchaError}
                            />
                          )}
                          {isFinalStep && (
                            <BasicStep
                              previousPage={previousPage}
                              handleSubmit={() => handleSubmit}
                              errors={errors}
                              touched={touched}
                              setFieldValue={setFieldValue}
                              values={values}
                              handleBlur={handleBlur}
                              handleChange={handleChange}
                              isRequired={isRequired}
                              setFieldTouched={setFieldTouched}
                              setIsPassValid={setIsPassValid}
                              isSignupLoading={isSignupLoading}
                              captchaError={captchaError}
                              setCaptchaError={setCaptchaError}
                              recaptcha={recaptcha}
                            />
                          )}
                        </Form>
                      )}
                    </Formik>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
