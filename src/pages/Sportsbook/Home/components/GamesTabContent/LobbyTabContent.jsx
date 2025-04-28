import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import sportsbookPageTabsTextContent, { getSportImageById } from './constant';
// import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import GamesSliderSection from '../GamesSliderSection';
import CustomGameCard from '../../../../../components/Common_UI/CustomGameCard';
import TopSportMatches from '../../TopSportMatches';
// import Search from '../../../OldCode/Search';

const LobbyTabContent = () => {
  const matchesRef = useRef();
  const location = useLocation();
  const { sports } = useSelector((state) => state.sportsbook.sport);

  const topSport =
    sports?.map((match, index) => ({
      id: match.sportId,
      gameCardContent: (
        <CustomGameCard gameImgSrc={match?.imageUrl || getSportImageById(match.sportId)} gameRankNumber={index + 1} />
      ),
    })) || [];

  return (
    <>
      <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent[0]} gamesSlider={topSport} />
      <TopSportMatches matchesRef={matchesRef} location={location} />
      {/* <SportsbookOdsSection sportsbookAccordion={sportsbookPageTabsTextContent.sportsbookOddsData} /> */}
    </>
  );
};

export default LobbyTabContent;
