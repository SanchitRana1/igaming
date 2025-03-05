import React from 'react';
import GamesSliderSection from '@component/Common_Sections/GamesSliderSection';
import casinoPageTabsTextContent from './constant';

const LiveCasinoTabContent = () => {
  console.log();

  return <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[1]} />;
};

export default LiveCasinoTabContent;
