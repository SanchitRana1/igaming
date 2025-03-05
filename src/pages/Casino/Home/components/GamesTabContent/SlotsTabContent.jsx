import React from 'react';
import GamesSliderSection from '@component/Common_Sections/GamesSliderSection';
import casinoPageTabsTextContent from './constant';

const SlotsTabContent = () => {
  console.log();

  return <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[2]} />;
};

export default SlotsTabContent;
