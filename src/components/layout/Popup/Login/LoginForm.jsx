import React from 'react';
import { useTranslation } from 'react-i18next';

const LoginForm = () => {
  // const theme = useTheme();
  const { t } = useTranslation();
  console.log(t)
  // const {
  //   showPassword,
  //   userData,
  //   userDataError,
  //   loginLoading,
  //   handleUserOnBlur,
  //   handleUserInputChange,
  //   handleClickShowPassword,
  //   handleSignin,
  //   toggleForgotPassword,
  //   handleLoginBtn,
  // } = useLoginUser(t);

  return (
    <div>LoginForm</div>
  );
};

export default LoginForm;
