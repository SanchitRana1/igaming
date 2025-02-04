import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { changePasswordStart, changePasswordSuccess } from '../../../redux-saga/profile/profile.redux';
import { changePasswordSchema } from '../schema';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const useChangePasswordHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { changePasswordData, changePasswordLoader } = useSelector((state) => state.profile);
  const [isChangedPasswordSuccess, setIsChangedPasswordSuccess] = useState(false);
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
    if (!changePasswordData) return;
    if (changePasswordData.passwordUpdate) {
      setIsChangedPasswordSuccess(true);
    } else if (changePasswordData.message === 'Old password incorrect') {
      setChangePasswordError((prev) => ({ ...prev, isOldPasswordWrong: true }));
    }
    dispatch(changePasswordSuccess(null));
  }, [changePasswordData, dispatch, t]);

  const resetError = (errorKey) => {
    setChangePasswordError((prev) => ({ ...prev, [errorKey]: false }));
    dispatch(changePasswordSuccess(null));
  };

  useMemo(() => {
    if (isChangedPasswordSuccess) {
      setIsChangedPasswordSuccess(false);
      openSuccessToaster({ message: t('passwordChangedSuccessfully') });
    }
  }, [isChangedPasswordSuccess]);

  const renderChangedPasswordSchema = useMemo(() => changePasswordSchema(t), [t]);
  return {
    renderChangedPasswordSchema,
    handleChangePasswordSubmit,
    t,
    changePasswordError,
    changePasswordLoader,
    resetError,
  };
};

export default useChangePasswordHooks;
