import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import sportsbookPageTabsTextContent, { getSportImageById } from './constant';
// import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import GamesSliderSection from '../GamesSliderSection';
import CustomGameCard from '../../../../../components/Common_UI/CustomGameCard';
import { setSelectedSport } from '../../../../../redux-saga/sportsbook/sport/sport.redux';
import LiveMatches from '../../LiveMatches';
import Prematches from '../../Prematches';
// import Search from '../../../OldCode/Search';

const LobbyTabContent = () => {
  const matchesRef = useRef();
  const location = useLocation();
  const { sports } = useSelector((state) => state.sportsbook.sport);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onSelectedSports = (info) => {
    if (location.pathname !== '/sportsbook') {
      location.pathname = '/sportsbook';
    }
    const selectedSport = sports?.find((sport) => sport.sportId === info?.sportId);

    if (selectedSport) {
      dispatch(setSelectedSport({ selectedSport: selectedSport.sportId }));
      navigate(`/sportsbook/sports/${selectedSport.sportId}`);
    }
  };

  const topSport =
    sports?.map((sport, index) => ({
      id: sport.sportId,
      gameCardContent: (
        <CustomGameCard
          gameImgSrc={sport?.imageUrl || getSportImageById(sport.sportId)}
          gameRankNumber={index + 1}
          game={sport}
          onGamePlayRedirect={onSelectedSports}
        />
      ),
    })) || [];

  return (
    <>
      <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent[0]} gamesSlider={topSport} />
      <LiveMatches matchesRef={matchesRef} location={location} />
      <Prematches matchesRef={matchesRef} location={location} />
    </>
  );
};

export default LobbyTabContent;
