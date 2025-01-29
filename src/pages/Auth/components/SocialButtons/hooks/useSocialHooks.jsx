import { useDispatch, useSelector } from 'react-redux';
import { metamaskLoginStart, phantomLoginStart } from '../../../../../redux-saga/auth/auth.redux';

const useSocialHooks = () => {
  const dispatch = useDispatch();
  const { metamaskLoading, phantomLoading } = useSelector((state) => state.auth);
  const handleMetaMaskLogin = () => {
    dispatch(metamaskLoginStart());
  };
  const handlePhantomLogin = () => {
    dispatch(phantomLoginStart());
  };
  return {
    handleMetaMaskLogin,
    handlePhantomLogin,
    metamaskLoading,
    phantomLoading,
  };
};

export default useSocialHooks;
