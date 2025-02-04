import React, { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// import GamesSlider from '../../GamesSlider/GamesSlider';
import CategoryGameWrap from './GameWrap';
import { getCategoryGamesStart } from '../../../../../redux-saga/casino/categoryGames/categoryGames.redux';
import notify from '../../../../../helpers/notify.helpers';
import { toggleLoginModal } from '../../../../../redux-saga/UI/UI.redux';
import CategoryGamesLoader from './CategoryGamesLoader';

const CategoryGames = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { categoryGames, loading } = useSelector((state) => state.casino.categoryGames);
  const { userData, walletAmount, isLoggedIn } = useSelector((state) => state.user);

  useEffect(() => {
    if ((isLoggedIn && userData) || !isLoggedIn) {
      dispatch(getCategoryGamesStart());
    }
  }, [ dispatch, userData, isLoggedIn ]);

  const navigateToGame = useCallback(
    (gameId, isDemo) => {
      if (!userData && !isDemo) {
        dispatch(toggleLoginModal());
        return;
      }
      if (Number(walletAmount) === 0) {
        notify('ERROR', t('COMMON.INSUFFICIENT_BALANCE'));
        return;
      }
      navigate(`/game/${ isDemo ? 'demo' : 'play' }/${ gameId }`);
    },
    [ userData, navigate, t, walletAmount, dispatch ]
  );

  return loading ? (
    <CategoryGamesLoader />
  ) : categoryGames?.length ? (
    categoryGames.map((item) => (
      <CategoryGameWrap
        category={item}
        key={item.gameSubCategoryId}
        navigateToGame={navigateToGame}
        language={i18n.language || 'en'}
      />
    ))
  ) : null;
};

export default CategoryGames;
