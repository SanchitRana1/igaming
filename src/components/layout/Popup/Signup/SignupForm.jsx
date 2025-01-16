/* eslint-disable template-curly-spacing */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import { useTranslation } from 'react-i18next';
// import FieldTooltipWrapper from '../FieldTooltipWrapper';

// import { CaretDownIcon } from '../../../../assets/icons';

const SignupForm = () => {
  // const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('xm'));
  const { t } = useTranslation();
  console.log(t)
  // const {
  //   userData,
  //   userDataError,
  //   // todaysDate,
  //   showPassword,
  //   signupLoading,
  //   countriesList,
  //   maxDate,
  //   recaptcha,
  //   handleUserInputChange,
  //   handleUserOnBlur,
  //   handleDateChange,
  //   handleSignUpBtn,
  //   handleClickShowPassword,
  //   handleLogin,
  //   handleCaptchaOnChange,
  // } = useCreateUser(t);

  return (
    <div>Signup</div>
  );
};

export default SignupForm;
