import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';

const BetskiOriginalsTabContent = () => {
  console.log();

  return (
    <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[0]} />
  );
};

export default BetskiOriginalsTabContent;
