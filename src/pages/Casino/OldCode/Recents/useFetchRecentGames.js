/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import notify from '../../../../helpers/notify.helpers';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { getRecentGamesStart } from '../../../../redux-saga/casino/recentGames/recentGames.redux';

const useFetchRecentGames = (t) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, games, loadMoreLoading } = useSelector((state) => state.casino.recentGames);
  const { walletAmount, isLoggedIn } = useSelector((state) => state.user);
  const observerTarget = useRef(null);

  useEffect(() => {
    dispatch(getRecentGamesStart());
  }, [dispatch, isLoggedIn]);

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
    games,
    loading,
    observerTarget,
    loadMoreLoading,
    navigateToGame,
  };
};

export default useFetchRecentGames;
