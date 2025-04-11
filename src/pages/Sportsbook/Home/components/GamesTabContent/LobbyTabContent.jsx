import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import sportsbookPageTabsTextContent, { getSportImageById } from './constant';
// import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import GamesSliderSection from '../GamesSliderSection';
import { closeEventsSocket, getTopSportMatchesStart } from '../../../../../redux-saga/sportsbook/matches/matches.redux';
import CustomGameCard from '../../../../../components/Common_UI/CustomGameCard';
import Search from '../../../OldCode/Search';

const LobbyTabContent = () => {
  const dispatch = useDispatch();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);

  useEffect(() => {
    dispatch(getTopSportMatchesStart({ isLive: isLiveMatches }));
    // matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [dispatch, isLiveMatches]);
  const { topSportMatches } = useSelector((state) => state.sportsbook.matches);

  const topSport =
    topSportMatches?.map((match, index) => ({
      id: match.sportId,
      gameCardContent: <CustomGameCard gameImgSrc={getSportImageById(match.sportId)} gameRankNumber={index + 1} />,
    })) || [];

  return (
    <>
      <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent[0]} gamesSlider={topSport} />
      <Search />
      {/* <SportsbookOdsSection sportsbookAccordion={sportsbookPageTabsTextContent.sportsbookOddsData} /> */}
    </>
  );
};

export default LobbyTabContent;
