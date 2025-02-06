import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { changePasswordStart, changePasswordSuccess } from '../../../redux-saga/profile/profile.redux';

const useChangePasswordHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { changePasswordData, changePasswordLoader } = useSelector((state) => state.profile);
  const [changePasswordError, setChangePasswordError] = useState({
    isOldPasswordWrong: false,
  });

  const encodePassword = (password) => btoa(password);

  const handleChangePasswordSubmit = (values) => {
    const payload = {
      oldPassword: encodePassword(values.oldPassword),
      newPassword: encodePassword(values.newPassword),
    };
    dispatch(changePasswordStart(payload));
  };

  useEffect(() => {
    if (changePasswordData?.message === 'Old password incorrect') {
      setChangePasswordError((prev) => ({ ...prev, isOldPasswordWrong: true }));
    }
    dispatch(changePasswordSuccess(null));
  }, [changePasswordData, dispatch, t]);

  const resetError = (errorKey) => {
    setChangePasswordError((prev) => ({ ...prev, [errorKey]: false }));
    dispatch(changePasswordSuccess(null));
  };

  return {
    handleChangePasswordSubmit,
    t,
    changePasswordError,
    changePasswordLoader,
    resetError,
  };
};

export default useChangePasswordHooks;
