import { useDispatch, useSelector } from 'react-redux';
import { loginStart, setLoginData, setModalContent } from '@reduxSaga/auth/auth.redux';

const useSimpleLoginHooks = () => {
  const dispatch = useDispatch();
  const { loading, loginData, metamaskAddress, modalContent } = useSelector((state) => state.auth); // get modalContent from redux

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

  return {
    handleLoginSubmit,
    loading,
    loginData,
    metamaskAddress,
    changeModal,
    setLoginData,
    activeModal: modalContent, // expose active modal
  };
};

export default useSimpleLoginHooks;
