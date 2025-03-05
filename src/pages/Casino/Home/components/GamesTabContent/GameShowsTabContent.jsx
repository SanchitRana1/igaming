import React from 'react';
import GamesSliderSection from '@component/Common_Sections/GamesSliderSection';
import casinoPageTabsTextContent from './constant';

const GameShowsTabContent = () => {
  console.log();

  return <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[4]} />;
};

export default GameShowsTabContent;
