import React from 'react';
import DiamondIcon from '../../../../../../assets/icons/Diamond';
import LiveCasinoIcon from '../../../../../../assets/icons/Live-Casino';
import SlotIcon from '../../../../../../assets/icons/Slot';
import TableGamesIcon from '../../../../../../assets/icons/Table-Games';
import GameShowsIcon from '../../../../../../assets/icons/Game-Shows';
import CustomGameCard from '../../../../../../components/Common_UI/CustomGameCard';

const imgPath = '/assets/images/stock-images/';

const betskiOriginalsGamesSliderCards = [
  {
    id: 1,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-01.webp`} />,
  },
  {
    id: 2,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-02.webp`} />,
  },
  {
    id: 3,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-03.webp`} />,
  },
  {
    id: 4,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-04.webp`} />,
  },
  {
    id: 5,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-05.webp`} />,
  },
  {
    id: 6,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-06.webp`} />,
  },
  {
    id: 7,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-07.webp`} />,
  },
  {
    id: 8,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-01.webp`} />,
  },
  {
    id: 9,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-original-game-img-02.webp`} />,
  },
];

const liveGamesSliderCards = [
  {
    id: 1,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-01.webp`} />,
  },
  {
    id: 2,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-02.webp`} />,
  },
  {
    id: 3,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-03.webp`} />,
  },
  {
    id: 4,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-04.webp`} />,
  },
  {
    id: 5,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-05.webp`} />,
  },
  {
    id: 6,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-06.webp`} />,
  },
  {
    id: 7,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-07.webp`} />,
  },
  {
    id: 8,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-08.webp`} />,
  },
  {
    id: 9,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-09.webp`} />,
  },
  {
    id: 10,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-10.webp`} />,
  },
  {
    id: 11,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-11.webp`} />,
  },
  {
    id: 12,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}casino-live-game-img-12.webp`} />,
  },
];

const casinoPageTabsTextContent = {
  casinoLobbyGamesContent: [
    {
      headingIcon: <DiamondIcon />,
      headingText: 'Betski Originals',
      viewAllBtnText: 'View All',
      playingText: '304',
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
    {
      headingIcon: <LiveCasinoIcon />,
      headingText: 'Live Casino',
      viewAllBtnText: 'View All',
      playingText: '304',
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <SlotIcon />,
      headingText: 'Slot',
      viewAllBtnText: 'View All',
      playingText: '304',
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
    {
      headingIcon: <TableGamesIcon />,
      headingText: 'Table Games',
      viewAllBtnText: 'View All',
      playingText: '304',
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <GameShowsIcon />,
      headingText: 'Game Shows',
      viewAllBtnText: 'View All',
      playingText: '304',
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
  ],
};

export const RESTRICTED_PROVIDERS = [53];
export default casinoPageTabsTextContent;
