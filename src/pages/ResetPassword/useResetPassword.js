import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { validatePassword } from '../../utils/formValidation';
import {
  resetPasswordStart,
  // resetPasswordState,
} from '../../redux-saga/resetPassword/resetPassword.redux';

const useResetPassword = (t) => {
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.resetPassword);
  const { newPasswordKey } = useParams();
  const [ userData, setUserData ] = useState({ password: '', confirmPassword: '' });
  const [ userDataError, setUserDataError ] = useState({ password: '', confirmPassword: '' });
  const [ showPassword, setShowPassword ] = useState({
    password: false,
    confirmPassword: false,
  });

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

  const handleClickShowPassword = (type) => {
    setShowPassword((current) => ({ ...current, [ type ]: !current[ type ] }));
  };

  const handleUserOnBlur = (e) => {
    const { value, id } = e.target;
    const isValueEmpty = !value || !value.trim();
    let errorMsg = '';

    switch (id) {
      case 'password':
        if (!validatePassword(value)) {
          errorMsg = t('COMMON.PASSWORD_VALIDATION');
        }
        break;
      case 'confirmPassword':
        if (isValueEmpty) {
          errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.CONFIRM_PASSWORD') }`;
        }
        if (userData.password !== value) {
          errorMsg = t('COMMON.PASSWORD_MATCH_VALIDATION');
        }
        break;
      default:
        errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.SOME_VALUE') }`;
        break;
    }
    setUserDataError((current) => ({
      ...current,
      [ id ]: errorMsg,
    }));
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    const fieldsError = {};
    let isError = false;
    if (!userData.password || userDataError.password) {
      isError = true;
      fieldsError.password = t('COMMON.PASSWORD_VALIDATION');
    }
    if (!userData.confirmPassword || userDataError.confirmPassword) {
      isError = true;
      if (userData.password !== userData.confirmPassword) {
        fieldsError.confirmPassword = t('COMMON.PASSWORD_MATCH_VALIDATION');
      } else {
        fieldsError.confirmPassword = `${ t('COMMON.PLEASE_ENTER') } ${ t('COMMON.CONFIRM_PASSWORD') }`;
      }
    }
    if (isError) {
      setUserDataError({ ...fieldsError });
    } else {
      dispatch(resetPasswordStart({ password: window.btoa(userData.password), token: newPasswordKey }));
    }
  };

  return {
    loading,
    showPassword,
    userDataError,
    userData,
    success,
    handleUserInputChange,
    handleResetPassword,
    handleUserOnBlur,
    handleClickShowPassword,
  };
};

export default useResetPassword;
