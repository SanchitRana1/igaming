import React from 'react';
import DiamondIcon from "../../../../assets/icons/Diamond";
import CustomGameCard from '../../../../components/Common_UI/CustomGameCard';
import LiveCasinoIcon from '../../../../assets/icons/Live-Casino';
import SlotIcon from '../../../../assets/icons/Slot';
import TableGamesIcon from '../../../../assets/icons/Table-Games';
import GameShowsIcon from '../../../../assets/icons/Game-Shows';
import ProviderIcon from '../../../../assets/icons/Provider';
import CustomProviderCard from '../../../../components/Common_UI/CustomProviderCard';

const imgPath = "../../../../../public/assets/images/stock-images/";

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

const providersSliderCards = [
  {
    id: 1,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-01.webp`} />,
  },
  {
    id: 2,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-02.webp`} />,
  },
  {
    id: 3,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-03.webp`} />,
  },
  {
    id: 4,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-04.webp`} />,
  },
  {
    id: 5,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-05.webp`} />,
  },
  {
    id: 6,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-06.webp`} />,
  },
  {
    id: 7,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-07.webp`} />,
  },
  {
    id: 8,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-01.webp`} />,
  },
  {
    id: 9,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-02.webp`} />,
  },
  {
    id: 10,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-03.webp`} />,
  },
  {
    id: 11,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-04.webp`} />,
  },
  {
    id: 12,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-05.webp`} />,
  },
  {
    id: 13,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-06.webp`} />,
  },
  {
    id: 14,
    providerCardContent: <CustomProviderCard providerImgSrc={`${imgPath}provider-logo-07.webp`} />,
  },
];

const casinoPageTextContent = {
  casinoPromoBannerContent: {
    cardContent: [
      {
        labelText: 'Promo',
        titleText: 'Weekly Race',
        paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
        textBtnText: 'Read More',
        btnText: 'Play Now',
        bannerImg: '../../../../../public/assets/images/stock-images/promo-casino-img-01.webp',
      },
      {
        labelText: 'Promo',
        titleText: 'Deposit Bonus',
        paraText: 'Deposit bonus message Win a share in $50,000 Every week',
        textBtnText: 'Read More',
        btnText: 'Play Now',
        bannerImg: '../../../../../public/assets/images/stock-images/promo-casino-img-02.webp',
      },
      {
        labelText: 'Promo',
        titleText: 'VIP Club',
        paraText: 'Experience the ultimate level progression! Win a share in $50,000 Every week',
        textBtnText: 'Read More',
        btnText: 'Play Now',
        bannerImg: '../../../../../public/assets/images/stock-images/promo-casino-img-03.webp',
      },
    ],
  },

  casinoLobbyGamesContent: [
    {
      headingIcon: <DiamondIcon />,
      headingText: "Betski Originals",
      viewAllBtnText: "View All",
      playingText: "304",
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
    {
      headingIcon: <LiveCasinoIcon />,
      headingText: "Live Casino",
      viewAllBtnText: "View All",
      playingText: "304",
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <SlotIcon />,
      headingText: "Slot",
      viewAllBtnText: "View All",
      playingText: "304",
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
    {
      headingIcon: <TableGamesIcon />,
      headingText: "Table Games",
      viewAllBtnText: "View All",
      playingText: "304",
      gamesSlider: liveGamesSliderCards,
    },
    {
      headingIcon: <GameShowsIcon />,
      headingText: "Game Shows",
      viewAllBtnText: "View All",
      playingText: "304",
      gamesSlider: betskiOriginalsGamesSliderCards,
    },
  ],

  casinoLobbyProvidersContent: {
    headingIcon: <ProviderIcon />,
    headingText: "Provider",
    viewAllBtnText: "View All",
    providersSlider: providersSliderCards,
  }
};

export default casinoPageTextContent;
