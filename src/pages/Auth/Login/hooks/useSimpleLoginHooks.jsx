import { useDispatch, useSelector } from 'react-redux';
import { useMemo, useState } from 'react';
import { loginStart, setLoginData, setModalContent } from '../../../../redux-saga/auth/auth.redux';

const useSimpleLoginHooks = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({
    invalidCredentials: false,
  });
  const { loading, loginData, metamaskAddress } = useSelector((state) => state.auth);
  const handleLoginSubmit = (values) => {
    const encodePassword = (password) => {
      if (typeof window !== 'undefined') {
        return btoa(password);
      }
      return Buffer.from(password).toString('base64');
    };
    const payload = {
      ...values,
      password: encodePassword(values?.password),
    };
    dispatch(loginStart(payload));
  };
  const changeModal = (content) => {
    dispatch(setModalContent(content));
  };
  const resetLoginData = (data) => {
    dispatch(setLoginData(data));
    setError({ ...error, invalidCredentials: false });
  };

  useMemo(() => {
    if (loginData === 'INVALID_CREDNTIALS') {
      setError({ ...error, invalidCredentials: true });
    }
  }, [loginData]);
  return {
    handleLoginSubmit,
    loading,
    loginData,
    metamaskAddress,
    changeModal,
    setLoginData,
    error,
    resetLoginData,
  };
};

export default useSimpleLoginHooks;
