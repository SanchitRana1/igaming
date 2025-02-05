import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';

const SlotsTabContent = () => {
  console.log();

  return (
    <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[2]} />
  );
};

export default SlotsTabContent;
