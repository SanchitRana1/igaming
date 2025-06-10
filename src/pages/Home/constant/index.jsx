import React from 'react';
import ImageIcon from '../../../assets/icons/Image';
import CasinoIcon from '../../../assets/icons/Casino';
import NewSportIcon from '../../../assets/icons/New-Sport';

const imgPath = '/assets/images/stock-images/';

const landingPageTextContent = {
  landingBannerContent: {
    titleText: 'The Undisputed King of Online Betting',
    btnText: 'Claim Welcome Bonus',
    imgSrcCasino: `${imgPath}landing-banner-img-01.webp`,
    casinoIcon: <CasinoIcon />,
    casinoText: 'Casino',
    imgSrcSports: `${imgPath}landing-banner-img-02.webp`,
    sportsIcon: <NewSportIcon />,
    sportsText: 'Sports',
  },

  landingSimpleBannerContent: {
    content: [
      {
        titleText: 'Watch and bet on the biggest events across sports and beyond',
        btnText: 'Sign Up',
        characterImgSrc: `${imgPath}landing-betski-banner-character-img-01.webp`,
        bgCircle: 'var(--secondaryMain-1000)',
        bgImgSrc: `${imgPath}landing-betski-banner-bg-img-01.webp`,
      },
      {
        titleText: 'Thousands of thrilling games. Thousands of ways to win big.',
        btnText: 'Sign Up',
        characterImgSrc: `${imgPath}landing-betski-banner-character-img-02.webp`,
        bgCircle: 'var(--primaryMain-1000)',
        bgImgSrc: `${imgPath}landing-betski-banner-bg-img-02.webp`,
      },
    ],
  },

  vipContent: {
    content: [
      {
        titleText: 'Enjoy the best odds with up to 99.5% return-to-player games',
        cardContent: [
          {
            headerIcon: <ImageIcon />,
            headerText: 'Bonus Boosts',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'Raffles & Races',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'Promotions',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'High return-to-player (RTP)',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          },
        ],
      },
      {
        titleText: 'Wager more and see your rewards grow as a Betski Affiliate',
        paraText:
          'Step into a world of unique benefits, personalized service and exclusive bonuses, only as a Betski Affiliate.',
        btnText: 'Become an Affiliate',
        cardContent: [
          {
            headerIcon: <ImageIcon />,
            headerText: 'Bonus Boosts',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'Raffles & Races',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'Promotions',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          },
          {
            headerIcon: <ImageIcon />,
            headerText: 'High return-to-player (RTP)',
            bodyText:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          },
        ],
      },
    ],
  },
};

export default landingPageTextContent;
