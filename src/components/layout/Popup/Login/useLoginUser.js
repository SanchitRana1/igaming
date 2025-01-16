import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleForgotPasswordModal, toggleSignUpModal } from '../../../../redux-saga/UI/UI.redux';
import { loginStart } from '../../../../redux-saga/auth/auth.redux';

const useLoginUser = (t) => {
  const dispatch = useDispatch();
  const [ showPassword, setShowPassword ] = useState(false);
  const loginLoading = useSelector((state) => state.auth.loginLoading);
  const [ userData, setUserData ] = useState({
    email: '',
    password: '',
  });
  const [ userDataError, setUserDataError ] = useState({
    email: '',
    password: '',
  });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleSignin = () => {
    dispatch(toggleSignUpModal());
  };
  const toggleForgotPassword = () => {
    dispatch(toggleForgotPasswordModal());
  };
  const handleUserInputChange = (e) => {
    const { id, value } = e.target;
    setUserData((current) => ({
      ...current,
      [ id ]: value,
    }));
    setUserDataError((current) => ({
      ...current,
      [ id ]: '',
    }));
  };

  const handleUserOnBlur = (e) => {
    const { value, id } = e.target;
    const isValueEmpty = !value || !value.trim();
    const errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ id === 'email' ? t('COMMON.EMAIL_USERNAME') : t('COMMON.PASSWORD') }`;

    if (isValueEmpty) {
      setUserDataError((current) => ({
        ...current,
        [ id ]: errorMsg,
      }));
    }
  };

  const handleLoginBtn = (e) => {
    e.preventDefault();
    const fieldsError = {};
    let isError = false;
    if (!userData.email || userDataError.email) {
      isError = true;
      fieldsError.email = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.EMAIL_ADDRESS') }`;
    }
    if (!userData.password || userDataError.password) {
      isError = true;
      fieldsError.password = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.PASSWORD') }`;
    }
    if (isError) {
      setUserDataError((current) => ({ ...current, ...fieldsError }));
    } else {
      dispatch(
        loginStart({
          email: userData.email,
          password: window.btoa(userData.password),
        })
      );
    }
  };

  return {
    showPassword,
    userData,
    userDataError,
    loginLoading,
    handleUserOnBlur,
    handleUserInputChange,
    handleClickShowPassword,
    handleSignin,
    toggleForgotPassword,
    handleLoginBtn,
  };
};

export default useLoginUser;
