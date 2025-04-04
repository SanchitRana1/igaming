import React from 'react';
import sportsbookPageTabsTextContent from './constant';
import SportsbookOdsSection from '../../../../../components/Common_Sections/SportsbookOdsSection';
import TopSportsSlider from './TopSportsSlider';

const LobbyTabContent = () => {
  console.log();

  return (
    <>
      <TopSportsSlider />

      <SportsbookOdsSection sportsbookAccordion={sportsbookPageTabsTextContent.sportsbookOddsData} />
    </>
  );
};

export default LobbyTabContent;
