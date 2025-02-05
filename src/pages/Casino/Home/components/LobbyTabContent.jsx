import React from 'react';
import GamesSliderSection from '../../../../components/Common_Sections/GamesSliderSection';
import casinoPageTextContent from '../constant';
import ProvidersSliderSection from '../../../../components/Common_Sections/ProvidersSliderSection';

const LobbyTabContent = () => {
  console.log();

  return (
    <>
      <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[0]} />
      <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[1]} />
      <ProvidersSliderSection {...casinoPageTextContent.casinoLobbyProvidersContent} />
      <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[2]} />
      <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[3]} />
      <GamesSliderSection {...casinoPageTextContent.casinoLobbyGamesContent[4]} />
    </>
  );
};

export default LobbyTabContent;
