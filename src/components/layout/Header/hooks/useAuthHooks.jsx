import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  logoutStart,
  setForgotPasswordData,
  setModalContent,
  setOpenAuthPopup,
} from '../../../../redux-saga/auth/auth.redux';
import { profileMenuList } from '../constant';

const useAuthHooks = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { modalContent, openAuthPopUp, isLoggedIn } = useSelector((state) => state.auth);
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

  return {
    t,
    modalContent,
    openAuthPopUp,
    handleOpen,
    handleClose,
    isLoggedIn,
    renderProfileMenuList,
  };
};

export default useAuthHooks;
