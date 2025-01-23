import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { validatePassword } from '../../../../utils/formValidation';
import { changePasswordStart } from '../../../../redux-saga/resetPassword/resetPassword.redux';
import notify from '../../../../helpers/notify.helpers';

const useChangePassword = (t) => {
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.resetPassword);
  const [ userData, setUserData ] = useState({ oldPassword: '', newPassword: '' });
  const [ userDataError, setUserDataError ] = useState({ oldPassword: '', newPassword: '' });
  const [ showPassword, setShowPassword ] = useState({
    oldPassword: false,
    newPassword: false,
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
      case 'oldPassword':
        if (isValueEmpty) {
          errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.OLD_PASSWORD') }`;
        }

        break;
      case 'newPassword':
        if (!validatePassword(value)) {
          errorMsg = t('COMMON.PASSWORD_VALIDATION');
        }
        if (isValueEmpty) {
          errorMsg = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.NEW_PASSWORD') }`;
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

  const handleSubmitChangePassword = (e) => {
    e.preventDefault();
    const fieldsError = {};
    let isError = false;
    if (userData.oldPassword === userData.newPassword) {
      notify('ERROR', t('PROFILE.SAME_NEW_OLD_PASSOWORD'));
      return;
    }
    if (!userData.oldPassword || userDataError.oldPassword) {
      isError = true;
      fieldsError.oldPassword = t('COMMON.PASSWORD_VALIDATION');
    }
    if (!userData.newPassword || userDataError.newPassword) {
      isError = true;
      fieldsError.newPassword = `${ t('COMMON.PLEASE_ENTER') } ${ t('PROFILE.NEW_PASSWORD') }`;
    }
    if (isError) {
      setUserDataError({ ...fieldsError });
    } else {
      dispatch(
        changePasswordStart({
          oldPassword: window.btoa(userData.oldPassword),
          newPassword: window.btoa(userData.newPassword),
        })
      );
    }
  };

  return {
    loading,
    showPassword,
    userDataError,
    userData,
    success,
    handleUserInputChange,
    handleSubmitChangePassword,
    handleUserOnBlur,
    handleClickShowPassword,
  };
};

export default useChangePassword;
