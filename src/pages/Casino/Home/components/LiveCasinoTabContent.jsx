import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';

const LiveCasinoTabContent = () => {
  console.log();

  return (
    <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[1]} />
  );
};

export default LiveCasinoTabContent;
