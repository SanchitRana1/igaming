import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { useNavigate } from 'react-router-dom';
import { filterByValue } from '../../../helpers/helper';

const useLandingHooks = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { banners } = useSelector((state) => state.banner);
  const homeBanner = filterByValue(banners, 'Home');
  const homeBottomBanner = filterByValue(banners, 'HomeBottom');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const openSignUpPopup = () => {
    dispatch(setModalContent('Register'));
    dispatch(setOpenAuthPopup(true));
  };

  const handleRedirectUrl = (url) => {
    if (url) {
      navigate(url);
    } else {
      openSignUpPopup();
    }
  };
  return {
    openSignUpPopup,
    isLoggedIn,
    homeBanner,
    handleRedirectUrl,
    homeBottomBanner,
  };
};

export default useLandingHooks;
