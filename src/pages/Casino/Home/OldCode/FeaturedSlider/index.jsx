import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllGamesStart, resetGames } from '../../../../redux-saga/casino/allGames/allGames.redux';
import FeaturedSliderWrap from './FeaturedSliderWrap';
import { FEATURED_GAME_SLIDER_SLIDES_LIMIT } from '../../../../constants';
import FeaturedLoader from './FeaturedLoader';

const FeaturedSlider = () => {
  const dispatch = useDispatch();
  const { loading, games } = useSelector((state) => state.casino.allGames);
  const { isLoggedIn, userData, walletAmount } = useSelector((state) => state.user);

  useEffect(() => {
    if ((isLoggedIn && userData) || !isLoggedIn) {
      dispatch(
        getAllGamesStart({
          limit: FEATURED_GAME_SLIDER_SLIDES_LIMIT,
          pageNo: 1,
          isTop: true,
        })
      );
    }
    return () => {
      dispatch(resetGames());
    };
  }, [ dispatch, isLoggedIn, userData ]);

  return loading ? (
    <FeaturedLoader />
  ) : games.length ? (
    <FeaturedSliderWrap games={games} isLoggedIn={isLoggedIn} walletAmount={walletAmount} />
  ) : null;
};

export default FeaturedSlider;
