import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../constants';
import notify from '../../../../helpers/notify.helpers';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { getFavGamesStart, resetFavGames } from '../../../../redux-saga/casino/favorite/favorite.redux';

const useFetchFavGames = (t) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, favGames, loadMoreLoading } = useSelector((state) => state.casino.favorite);
  const { walletAmount, isLoggedIn } = useSelector((state) => state.user);
  const observerTarget = useRef(null);
  // const page = useRef(0);

  // useEffect(() => {
  //   dispatch(resetFavGames());
  //   page.current = 0;
  //   return () => {
  //     dispatch(resetFavGames());
  //   };
  // }, [ dispatch, isLoggedIn ]);

  useEffect(() => {
    dispatch(resetFavGames());
    dispatch(getFavGamesStart());
  }, [ dispatch ]);

  // useEffect(() => {
  //   let obsTarget = null;
  //   let observer = null;

  //   observer = new IntersectionObserver(
  //     (entries) => {
  //       if (entries[ 0 ].isIntersecting) {
  //         page.current += 1;
  //         const resObject = {
  //           initialLoading: page.current === 1,
  //           limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
  //           pageNo: page.current,
  //           loadMoreGames: page.current !== 1,
  //         };
  //         dispatch(getFavGamesStart(resObject));
  //       }
  //     },
  //     { threshold: 1 }
  //   );

  //   obsTarget = observerTarget.current;
  //   if (observerTarget.current) {
  //     observer.observe(observerTarget.current);
  //   }
  //   if ((count !== -1 && favGames.length >= count) || error === 'API_FAIL') {
  //     observer.unobserve(obsTarget);
  //   }

  //   return () => {
  //     if (obsTarget && observer) {
  //       observer.unobserve(obsTarget);
  //     }
  //   };
  // }, [ observerTarget, dispatch, count, favGames, error ]);

  const navigateToGame = (gameId, isDemo) => {
    if (!isLoggedIn && !isDemo) {
      dispatch(toggleLoginModal());
      return;
    }
    if (Number(walletAmount) === 0) {
      notify('ERROR', t('COMMON.INSUFFICIENT_BALANCE'));
      return;
    }
    navigate(`/game/${ isDemo ? 'demo' : 'play' }/${ gameId }`);
  };

  return {
    favGames,
    loading,
    observerTarget,
    loadMoreLoading,
    navigateToGame,
  };
};

export default useFetchFavGames;
