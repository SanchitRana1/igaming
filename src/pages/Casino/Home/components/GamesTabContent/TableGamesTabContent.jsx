import React from 'react';
import GamesSliderSection from '@component/Common_Sections/GamesSliderSection';
import casinoPageTabsTextContent from './constant';

const TableGamesTabContent = () => {
  console.log();

  return <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[3]} />;
};

export default TableGamesTabContent;
