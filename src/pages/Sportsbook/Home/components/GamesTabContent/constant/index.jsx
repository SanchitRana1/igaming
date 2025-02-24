import React from 'react';
import DiamondIcon from '../../../../../../assets/icons/Diamond';
import CustomGameCard from '../../../../../../components/Common_UI/CustomGameCard';

const imgPath = '/assets/images/stock-images/';

const sportsbookGamesSliderCards = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  gameCardContent: (
    <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-0${(index % 7) + 1}.webp`} gameRankNumber={index + 1} />
  ),
}));

const sportsbookPageTabsTextContent = {
  sportsbookLobbyGamesContent: [
    {
      headingIcon: <DiamondIcon />,
      headingText: 'Top Sports',
      viewAllBtnText: 'View All',
      // playingText: '304',
      gamesSlider: sportsbookGamesSliderCards,
    },
  ],

  sportsbookOddsData: [
    { title: 'WTA Brisbane, Australia Women Singles', content: '123' },
    { title: 'WTA Brisbane, Australia Women Singles', content: '456' },
    { title: 'WTA Brisbane, Australia Women Singles', content: '789' },
    { title: 'WTA Brisbane, Australia Women Singles', content: '123' },
    { title: 'WTA Brisbane, Australia Women Singles', content: '456' },
    { title: 'WTA Brisbane, Australia Women Singles', content: '789' },
  ],
};

export default sportsbookPageTabsTextContent;
