import { useDispatch, useSelector } from 'react-redux';
import { signupStart, setModalContent } from '../../../../redux-saga/auth/auth.redux';

const useSignupHook = () => {
  const dispatch = useDispatch();
  const { signupLoading, basicFormData } = useSelector((state) => state.auth);

  const encodePassword = (password) => {
    if (typeof window !== 'undefined') {
      return btoa(password);
    }
    return Buffer.from(password).toString('base64');
  };

  console.log('=-=-=-=-=-', basicFormData);
  const handleSignupSubmit = (values) => {
    const payload = {
      ...values,
      password: encodePassword(values?.password),
      ...basicFormData,
    };
    dispatch(signupStart(payload));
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
