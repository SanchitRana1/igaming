import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react';
// import { FavoritesIcon } from '../../../../assets/icons';
// import session from '../../../utils/session';
import { toggleSportsbookMatchFavBtn } from '.../../../../helpers/store-operations';
import FavMatchBtnWrapper from './style';
// import { checkFavMatchStatus } from '../../../utils/helper';

const FavMatchButton = ({ className = '', matchId = 0, favorite = false }) => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const matchFavStatus = useSelector(
    (state) => state.sportsbook.favorite.matchFavStatus
    // (oldStatus, newStatus) => {
    //   console.log(checkFavMatchStatus(oldStatus, matchId) === checkFavMatchStatus(newStatus, matchId), 'newStatus')
    //   return checkFavMatchStatus(oldStatus, matchId) === checkFavMatchStatus(newStatus, matchId);
    // }
  );
  const [isFav, setIsFav] = useState(favorite);

  // useEffect(() => {
  //   const favGame = session.getSportsbookMatch(matchId);
  //   if (favGame !== undefined) {
  //     setIsFav(!!favGame);
  //   }
  // }, [ matchId ]);

  useEffect(() => {
    if (`${matchFavStatus?.matchId}` === `${matchId}`) {
      setIsFav(!!matchFavStatus?.favStatus);
      // session.addSportsbookMatch(matchId, status);
    }
  }, [dispatch, matchFavStatus, matchId]);

  return (
    <FavMatchBtnWrapper
      onClick={() => toggleSportsbookMatchFavBtn(isLoggedIn, matchId)}
      className={className}
      active={isFav ? 1 : 0}
    >
      {/* <FavoritesIcon /> */}Fav
    </FavMatchBtnWrapper>
  );
};

export default FavMatchButton;
