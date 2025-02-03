import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '../../../redux-saga/auth/auth.redux';

const useLandingHooks = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const openSignUpPopup = () => {
    dispatch(setModalContent('Register'));
    dispatch(setOpenAuthPopup(true));
  };
  return {
    openSignUpPopup,
    isLoggedIn,
  };
};

export default useLandingHooks;
