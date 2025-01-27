import { useDispatch, useSelector } from 'react-redux';
import { signupStart, setModalContent } from '../../../../redux-saga/auth/auth.redux';

const useSignupHook = () => {
  const dispatch = useDispatch();
  const { signupLoading } = useSelector((state) => state.auth);
  const handleSignupSubmit = (values) => {
    dispatch(signupStart(values));
  };
  const changeModal = (content) => {
    dispatch(setModalContent(content));
  };
  return {
    handleSignupSubmit,
    signupLoading,
    changeModal,
  };
};

export default useSignupHook;
