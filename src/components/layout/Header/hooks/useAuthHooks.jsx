import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '../../../../redux-saga/auth/auth.redux';

const useAuthHooks = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { modalContent, openAuthPopUp } = useSelector((state) => state.auth);

  const handleOpen = (content) => {
    dispatch(setModalContent(content));
    dispatch(setOpenAuthPopup(true));
  };

  const handleClose = () => {
    dispatch(setOpenAuthPopup(false));
  };

  return {
    t,
    modalContent,
    openAuthPopUp,
    handleOpen,
    handleClose,
  };
};

export default useAuthHooks;
