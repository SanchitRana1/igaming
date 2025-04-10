import React from 'react'
import CustomSearchField from '../../../../../components/Common_UI/CustomSearchField';
import SportsbookMarketsOddsSection from '../../../../../components/Common_Sections/SportsbookMarketsOddsSection';
import sportsbookMarketsPageTabsTextContent from './constant';

const MainMarketsTabContent = () => {
  console.log();

  return (
    <>
      <CustomSearchField />

      <SportsbookMarketsOddsSection sportsbookMarketsAccordion={sportsbookMarketsPageTabsTextContent.sportsbookMarketsOddsData} />
    </>
  )
}

export default MainMarketsTabContent