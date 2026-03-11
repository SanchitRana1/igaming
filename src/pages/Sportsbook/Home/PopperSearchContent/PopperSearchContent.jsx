import React from 'react';
import PopperSearchContentWrapper from './style';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import LobbyTabContent from '../components/GamesTabContent/LobbyTabContent';
import PopperSearchContentMarkets from './components/PopperSearchContentMarkets';
import marketPanelsData from './components/constant';

const tabs = [
  { label: 'Cricket', value: 0 },
  { label: 'Soccer', value: 1 },
];

const tabPanels = [
  {
    value: 0,
    content: (
      <>
        {marketPanelsData.map((panel, index) => (
          <PopperSearchContentMarkets
            key={index}
            homeTeam={panel.homeTeam}
            awayTeam={panel.awayTeam}
            statusText={panel.statusText}
            breadcrumbsItems={panel.breadcrumbsItems}
          />
        ))}
        <LobbyTabContent />
      </>
    ),
  },
  {
    value: 1,
    content: (
      <>
        {marketPanelsData.map((panel, index) => (
          <PopperSearchContentMarkets
            key={index}
            homeTeam={panel.homeTeam}
            awayTeam={panel.awayTeam}
            statusText={panel.statusText}
            breadcrumbsItems={panel.breadcrumbsItems}
          />
        ))}
        <LobbyTabContent />
      </>
    ),
  },
];

const PopperSearchContent = () => {
  console.log();

  return (
    <PopperSearchContentWrapper className="popper-search-content-wrapper">
      <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} className="popper-search-content-tabs-wrapper" />
    </PopperSearchContentWrapper>
  );
};

export default PopperSearchContent;
