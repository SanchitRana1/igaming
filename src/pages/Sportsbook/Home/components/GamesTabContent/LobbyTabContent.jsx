import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import sportsbookPageTabsTextContent from './constant';
// import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import GamesSliderSection from '../GamesSliderSection';
import HomeMarketAccordion from '../HomeMarketAccordion';
import CustomGameCard from '../../../../../components/Common_UI/CustomGameCard';
import { setSelectedSport } from '../../../../../redux-saga/sportsbook/sport/sport.redux';
import LiveMatches from '../../LiveMatches';
import Prematches from '../../Prematches';
import ThreeDotLoader from '../../../../../components/layout/Loader/ThreeDotLoader';
// import Search from '../../../OldCode/Search';

const LobbyTabContent = ({ searchText, onlyTopSports }) => {
  const { t } = useTranslation();
  const matchesRef = useRef();
  const location = useLocation();
  const { sports, loading } = useSelector((state) => state.sportsbook.sport);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onSelectedSports = (info) => {
    if (location.pathname !== '/sportsbook') {
      location.pathname = '/sportsbook';
    }
    const selectedSport = sports?.find((sport) => sport.sportId === info?.sportId);

    if (selectedSport) {
      dispatch(setSelectedSport({ selectedSport: selectedSport.sportId }));
      navigate(`/sportsbook/${selectedSport.sportId}`);
    }
  };

  const topSport =
    sports?.map((sport, index) => ({
      id: sport.sportId,
      gameCardContent: (
        <CustomGameCard
          gameImgSrc={sport?.imageUrl || '../../../public/assets/images/stock-images/default-game-img.webp'}
          gameRankNumber={index + 1}
          game={sport}
          onGamePlayRedirect={onSelectedSports}
          // noPlayBtn
        />
      ),
    })) || [];

  return (
    <>
      {!onlyTopSports && <HomeMarketAccordion />}
      {!loading ? (
        <GamesSliderSection
          {...sportsbookPageTabsTextContent(t, onlyTopSports).sportsbookLobbyGamesContent[0]}
          gamesSlider={topSport}
        />
      ) : (
        <ThreeDotLoader />
      )}
      {!onlyTopSports && (
        <>
          <LiveMatches matchesRef={matchesRef} location={location} searchText={searchText} />
          <Prematches matchesRef={matchesRef} location={location} searchText={searchText} />
        </>
      )}
    </>
  );
};

export default LobbyTabContent;
