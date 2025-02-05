import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';

const GameShowsTabContent = () => {
  console.log();

  return (
    <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[4]} />
  );
};

export default GameShowsTabContent;
