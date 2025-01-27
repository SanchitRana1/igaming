import { useDispatch, useSelector } from 'react-redux';
import { forgotPasswordStart } from '../../../../redux-saga/auth/auth.redux';

const useForgetPasswordHooks = () => {
  const { forgotPasswordLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const handleForgetPasswordSubmit = (values) => {
    dispatch(forgotPasswordStart(values));
  };

  return {
    handleForgetPasswordSubmit,
    forgotPasswordLoading,
  };
};

export default useForgetPasswordHooks;
