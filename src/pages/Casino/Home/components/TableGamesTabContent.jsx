import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';

const TableGamesTabContent = () => {
  console.log();

  return (
    <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[3]} />
  );
};

export default TableGamesTabContent;
