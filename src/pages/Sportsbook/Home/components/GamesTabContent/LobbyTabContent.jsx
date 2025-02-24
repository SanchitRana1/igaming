import React from 'react';
import GamesSliderSection from '../../../../../components/Common_Sections/GamesSliderSection';
import sportsbookPageTabsTextContent from './constant';
import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';

const LobbyTabContent = () => {
  console.log();

  return (
    <>
      <GamesSliderSection {...sportsbookPageTabsTextContent.sportsbookLobbyGamesContent[0]} />

      <SportsbookOdsSection sportsbookAccordion={sportsbookPageTabsTextContent.sportsbookOddsData} />
    </>
  );
};

export default LobbyTabContent;
