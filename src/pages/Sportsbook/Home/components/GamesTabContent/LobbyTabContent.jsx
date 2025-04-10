import React from 'react';
import sportsbookPageTabsTextContent from './constant';
import SportsbookOddsSection from '../../../../../components/Common_Sections/SportsbookOddsSection';
import GamesSliderSection from '../GamesSliderSection';

const LobbyTabContent = () => {
  console.log();

  return (
    <>
      <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent[0]} />

      <SportsbookOddsSection sportsbookAccordion={sportsbookPageTabsTextContent.sportsbookOddsData} />
    </>
  );
};

export default LobbyTabContent;
