import React from 'react';
import sportsbookPageTabsTextContent from './constant';
import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import GamesSliderSection from '../GamesSliderSection';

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
