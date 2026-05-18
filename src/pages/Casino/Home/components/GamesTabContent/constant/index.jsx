import React from 'react';
import { translateLanguage } from '../../../../../../translation';
import DiamondIcon from '../../../../../../assets/icons/Diamond';
import LiveIcon from '../../../../../../assets/icons/Live';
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

export const liveGamesSliderCards = [
  // {
  //   id: 1,
  //   gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}EVOLUTION_0000s_0004_VIP ROULETTE.webp`} isComingSoon />,
  // },
  // {
  //   id: 2,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}EVOLUTION_0000s_0024_ULTIMATE TEXAS HOLDEM.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 3,
  //   gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}EVOLUTION_0000s_0028_CRAPS.webp`} isComingSoon />,
  // },
  // {
  //   id: 4,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}EVOLUTION GAME SHOWS_0000s_0024_MONOPOLY.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 5,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}EVOLUTION GAME SHOWS_0000s_0027_CRAZY TIME.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 6,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0000_TREASURE ISLAND.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 7,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0001_ONE BLACKJACK.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 8,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0003_POWERUP ROULETTE.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 9,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0008_ROULETTE.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 10,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0009_BACCARAT.webp`} isComingSoon />
  //   ),
  // },
  // {
  //   id: 11,
  //   gameCardContent: (
  //     <CustomGameCard gameImgSrc={`${imgPath}PRAGMATIC LIVE CASINO_0000s_0010_BLACKJACK.webp`} isComingSoon />
  //   ),
  // },
];

export const BetskiOriginalCards = [
  {
    id: 1,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Dice.webp`} isComingSoon />,
  },
  {
    id: 2,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Limbo.webp`} isComingSoon />,
  },
  {
    id: 3,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Hilo.webp`} isComingSoon />,
  },
  {
    id: 4,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Wheel.webp`} isComingSoon />,
  },
  {
    id: 5,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Poker.webp`} isComingSoon />,
  },
  {
    id: 6,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}MultiCrash.webp`} isComingSoon />,
  },
  {
    id: 7,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Plinko.webp`} isComingSoon />,
  },
  {
    id: 8,
    gameCardContent: <CustomGameCard gameImgSrc={`${imgPath}Crash.webp`} isComingSoon />,
  },
];

const casinoPageTabsTextContent = {
  casinoLobbyGamesContent: [
    {
      headingIcon: <DiamondIcon />,
      headingText: 'Betski Originals',
      viewAllBtnText: translateLanguage('viewAll'),
      playingText: '304',
      gamesSlider: BetskiOriginalCards,
    },
    {
      headingIcon: <LiveIcon />,
      headingText: 'Live Casino',
      viewAllBtnText: translateLanguage('viewAll'),
      playingText: '304',
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <SlotIcon />,
      headingText: 'Slot',
      viewAllBtnText: translateLanguage('viewAll'),
      playingText: '304',
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
    {
      headingIcon: <TableGamesIcon />,
      headingText: 'Table Games',
      viewAllBtnText: translateLanguage('viewAll'),
      playingText: '304',
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <GameShowsIcon />,
      headingText: 'Game Shows',
      viewAllBtnText: translateLanguage('viewAll'),
      playingText: '304',
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
  ],
};

export const RESTRICTED_PROVIDERS = ['betskiOriginals'];
export default casinoPageTabsTextContent;
