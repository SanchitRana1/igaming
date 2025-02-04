import React from 'react';
import DiamondIcon from "../../../../assets/icons/Diamond";
import CustomGameCard from '../../../../components/Common_UI/CustomGameCard';

const gamesSliderCardsData = [
  {
    id: 1,
    gameCardContent: <CustomGameCard title="Game 1" imageSrc="game1.jpg" />,
  },
  {
    id: 2,
    gameCardContent: <CustomGameCard title="Game 2" imageSrc="game2.jpg" />,
  },
  {
    id: 3,
    gameCardContent: <CustomGameCard title="Game 3" imageSrc="game3.jpg" />,
  },
  {
    id: 4,
    gameCardContent: <CustomGameCard title="Game 4" imageSrc="game4.jpg" />,
  },
  {
    id: 5,
    gameCardContent: <CustomGameCard title="Game 1" imageSrc="game1.jpg" />,
  },
  {
    id: 6,
    gameCardContent: <CustomGameCard title="Game 2" imageSrc="game2.jpg" />,
  },
  {
    id: 7,
    gameCardContent: <CustomGameCard title="Game 3" imageSrc="game3.jpg" />,
  },
  {
    id: 8,
    gameCardContent: <CustomGameCard title="Game 4" imageSrc="game4.jpg" />,
  },
  {
    id: 9,
    gameCardContent: <CustomGameCard title="Game 4" imageSrc="game4.jpg" />,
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

  casinoLobbyGamesContent: {
    headingIcon: <DiamondIcon />,
    headingText: "Betski Originals",
    viewAllBtnText: "View All",
    gamesSlider: gamesSliderCardsData,
  },
};

export default casinoPageTextContent;
