import React, { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { FavoritesIcon, FavoritesStrokeIcon } from '../../../assets/icons';
import { resetFavGameState } from '../../../redux-saga/casino/favorite/favorite.redux';
import session from '../../../utils/session';
import { checkFavGameStatus } from '../../../helpers/helper';
import { toggleCasinoGameFavBtn } from '../../../helpers/store-operations';

const FavButton = ({ className, gameId, favorite = false }) => {
  const gameStatus = useSelector(
    (state) => state.casino.favorite.gameStatus,
    (oldStatus, newStatus) => checkFavGameStatus(oldStatus, gameId) === checkFavGameStatus(newStatus, gameId)
  );
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const dispatch = useDispatch();
  const [ isFav, setIsFav ] = useState(favorite);

  useEffect(() => {
    const favGame = session.getCasinoFavGame(gameId);
    if (favGame !== undefined) {
      setIsFav(!!favGame);
    }
  }, [ gameId ]);

  useEffect(() => {
    if (gameStatus?.casinoGameId === gameId) {
      const status = !!gameStatus?.favStatus;
      setIsFav(status);
      session.addCasinoFavGame(gameId, status);
      dispatch(resetFavGameState());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ gameStatus, gameId ]);

  return (
    <Checkbox
      className={className}
      checked={isFav}
      onChange={() => toggleCasinoGameFavBtn(isLoggedIn, gameId)}
      icon={<FavoritesStrokeIcon />}
      checkedIcon={<FavoritesIcon />}
    />
  );
};

export default FavButton;
