import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getAllGamesStart, resetGames } from '../../../../redux-saga/casino/allGames/allGames.redux';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../../constants';
import notify from '../../../../helpers/notify.helpers';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';

const useFetchGames = (t) => {
  const { category = '', categoryId = '', subCategoryId = '', subCategory = '' } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, categoriesGames, count, loadMoreLoading, error } = useSelector((state) => state.casino.allGames);
  const { userData, walletAmount, isLoggedIn } = useSelector((state) => state.user);
  const observerTarget = useRef(null);
  const page = useRef(0);

  useEffect(() => {
    dispatch(resetGames());
    page.current = 0;
    return () => {
      dispatch(resetGames());
    };
  }, [ categoryId, subCategoryId, dispatch, userData ]);

  useEffect(() => {
    let obsTarget = null;
    let observer = null;

    if ((isLoggedIn && userData) || !isLoggedIn) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[ 0 ].isIntersecting) {
            page.current += 1;
            const resObject = {
              categoriesGames: true,
              initialLoading: page.current === 1,
              isTop: false,
              category: categoryId ? [ parseInt(categoryId, 10) ] : [],
              provider: [],
              limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
              pageNo: page.current,
              loadMoreGames: page.current !== 1,
            };
            if (subCategoryId) {
              resObject.subCategory = [ parseInt(subCategoryId, 10) ];
            }
            dispatch(getAllGamesStart(resObject));
          }
        },
        { threshold: 1 }
      );

      obsTarget = observerTarget.current;
      if (observerTarget.current) {
        observer.observe(observerTarget.current);
      }
      if ((count !== -1 && categoriesGames.length >= count) || error === 'API_FAIL') {
        observer.unobserve(obsTarget);
      }
    }

    return () => {
      if (obsTarget && observer) {
        observer.unobserve(obsTarget);
      }
    };
  }, [ observerTarget, categoryId, dispatch, subCategoryId, count, categoriesGames, error, isLoggedIn, userData ]);

  const navigateToGame = (gameId, isDemo) => {
    if (!userData && !isDemo) {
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
    categoriesGames,
    loading,
    subCategory,
    observerTarget,
    loadMoreLoading,
    category,
    page,
    navigateToGame,
  };
};

export default useFetchGames;
