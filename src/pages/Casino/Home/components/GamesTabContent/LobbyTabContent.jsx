import React from 'react';
import GamesSliderSection from '../../../../../components/Common_Sections/GamesSliderSection';
import ProvidersSliderSection from '../../../../../components/Common_Sections/ProvidersSliderSection';
import casinoPageTabsTextContent from './constant';

const LobbyTabContent = () => {
  console.log();

  return (
    <>
      <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[0]} />
      <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[1]} />
      <ProvidersSliderSection {...casinoPageTabsTextContent.casinoLobbyProvidersContent} />
      <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[2]} />
      <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[3]} />
      <GamesSliderSection {...casinoPageTabsTextContent.casinoLobbyGamesContent[4]} />
    </>
  );
};

export default LobbyTabContent;
