/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../constants';
import notify from '../../helpers/notify.helpers';
import { toggleLoginModal } from '../../redux-saga/UI/UI.redux';

const useGlobalSearch = (t) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, result } = useSelector((state) => state.globalSearch);
  const { walletAmount, isLoggedIn } = useSelector((state) => state.user);
  const observerTarget = useRef(null);

  const navigateToGame = (gameId, isDemo) => {
    if (!isLoggedIn && !isDemo) {
      dispatch(toggleLoginModal());
      return;
    }
    if (Number(walletAmount) === 0) {
      notify('ERROR', t('COMMON.INSUFFICIENT_BALANCE'));
      return;
    }
    navigate(`/game/${isDemo ? 'demo' : 'play'}/${gameId}`);
  };

  return {
    result,
    observerTarget,
    loading,
    navigateToGame,
  };
};

export default useGlobalSearch;
