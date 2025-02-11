import React from 'react';
import DiamondIcon from '../../../../../../assets/icons/Diamond';
import CustomGameCard from '../../../../../../components/Common_UI/CustomGameCard';

const imgPath = '/assets/images/stock-images/';

const sportsbookGamesSliderCards = [
  {
    id: 1,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-01.webp`} gameRankNumber="1" />,
  },
  {
    id: 2,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-02.webp`} gameRankNumber="2" />,
  },
  {
    id: 3,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-03.webp`} gameRankNumber="3" />,
  },
  {
    id: 4,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-04.webp`} gameRankNumber="4" />,
  },
  {
    id: 5,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-05.webp`} gameRankNumber="5" />,
  },
  {
    id: 6,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-06.webp`} gameRankNumber="6" />,
  },
  {
    id: 7,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-07.webp`} gameRankNumber="7" />,
  },
  {
    id: 8,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-01.webp`} gameRankNumber="8" />,
  },
  {
    id: 9,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}sportsbook-game-img-02.webp`} gameRankNumber="9" />,
  },
];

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
};

export default sportsbookPageTabsTextContent;
