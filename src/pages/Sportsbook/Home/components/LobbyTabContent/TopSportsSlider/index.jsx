import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTopSportStart } from '../../../../../../redux-saga/sportsbook/sport/sport.redux';
import sportsbookPageTabsTextContent from '../constant';
import GamesSliderSection from '../../GamesSliderSection';

const TopSportsSlider = () => {
  const { topSportsData } = useSelector((state) => state.sportsbook.sport);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getTopSportStart());
  }, [dispatch]);

  return (
    <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent} gamesSlider={topSportsData} />
  );
};

export default TopSportsSlider;
