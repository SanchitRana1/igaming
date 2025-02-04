import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getFavoriteMatchesStart } from '../../../../redux-saga/sportsbook/favorite/favorite.redux';
import FavMatches from './FavMatches';

const Favorites = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getFavoriteMatchesStart());
  }, [ dispatch ]);

  return <FavMatches />;
};

export default Favorites;
