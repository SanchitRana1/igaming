import { useDispatch, useSelector } from 'react-redux';
import { loginStart, setModalContent } from '../../../../redux-saga/auth/auth.redux';

const useSimpleLoginHooks = () => {
  const dispatch = useDispatch();
  const { loading, loginData, metamaskAddress } = useSelector((state) => state.auth);
  const handleLoginSubmit = (values) => {
    dispatch(loginStart(values));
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
  };
};

export default useSimpleLoginHooks;
