import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ROUTE_PATHS } from '@routes/routesPath';
import { setItem, setLocalLanguage } from '@helpers/cookie.helpers';
import {
  logoutStart,
  setForgotPasswordData,
  setLogout,
  setModalContent,
  setOpenAuthPopup,
} from '@reduxSaga/auth/auth.redux';
import { fetchUserStart } from '@reduxSaga/profile/profile.redux';
import { profileMenuList } from '../constant';

const useAuthHooks = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { modalContent, openAuthPopUp, isLoggedIn, isLoggedOut } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const { selectedLanguageIndex } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchUserStart());
  }, [dispatch]);

  const handleOpen = (content) => {
    dispatch(setModalContent(content));
    dispatch(setOpenAuthPopup(true));
  };

  const handleClose = () => {
    dispatch(setOpenAuthPopup(false));
    dispatch(setForgotPasswordData(null));
  };

  const changePath = (pathname) => {
    navigate(pathname);
  };
  const logoutFunc = () => {
    dispatch(logoutStart());
  };

  const renderProfileMenuList = useMemo(() => {
    const result = profileMenuList(t, changePath, logoutFunc);
    return result;
  }, [profileMenuList, t]);

  useEffect(() => {
    if (isLoggedOut) {
      changePath(ROUTE_PATHS.HOME);
      setLocalLanguage(i18n.language);
      setItem('selectedLanguageIndex', selectedLanguageIndex);
      dispatch(setLogout(false));
    }
  }, [isLoggedOut]);

  return {
    t,
    modalContent,
    openAuthPopUp,
    handleOpen,
    handleClose,
    isLoggedIn,
    renderProfileMenuList,
    userData,
  };
};

export default useAuthHooks;
