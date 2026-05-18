import React from 'react';
import ImageIcon from '../../../assets/icons/Image';
import CasinoIcon from '../../../assets/icons/Casino';
import NewSportIcon from '../../../assets/icons/New-Sport';

const imgPath = '/assets/images/stock-images/';

const landingPageTextContent = (t) => ({
  landingBannerContent: {
    titleText: t('theMostRewardingCasinoExperience'),
    btnText: t('claimWelcomeBonus'),
    imgSrcCasino: `${imgPath}landing-banner-img-001.webp`,
    casinoIcon: <CasinoIcon />,
    casinoText: t('casino'),
    imgSrcSports: `${imgPath}landing-banner-img-002.webp`,
    sportsIcon: <NewSportIcon />,
    sportsText: t('sports'),
  },

  landingSimpleBannerContent: {
    content: [
      {
        titleText: t('watchAndBetOnBiggestEvents'),
        btnText: t('signUp'),
        characterImgSrc: `${imgPath}landing-betski-banner-character-img-01.webp`,
        bgCircle: 'var(--secondaryMain-1000)',
        bgImgSrc: `${imgPath}landing-betski-banner-bg-img-01.webp`,
      },
      {
        titleText: t('thousandsOfThrillingGames'),
        btnText: t('signUp'),
        characterImgSrc: `${imgPath}landing-betski-banner-character-img-02.webp`,
        bgCircle: 'var(--primaryMain-1000)',
        bgImgSrc: `${imgPath}landing-betski-banner-bg-img-02.webp`,
      },
    ],
  },

  vipContent: {
    content: [
      {
        titleText: t('enjoyBestOdds'),
        cardContent: [
          {
            headerIcon: <ImageIcon />,
            headerText: t('bonusBoosts'),
            bodyText: t('loremIpsumText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('rafflesAndRaces'),
            bodyText: t('loremIpsumText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('promotions'),
            bodyText: t('loremIpsumText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('highReturnToPlayerRTP'),
            bodyText: t('loremIpsumText'),
          },
        ],
      },
      {
        titleText: t('wagerMoreAndSeeRewardsGrow'),
        paraText: t('stepIntoWorldOfUniqueBenefits'),
        btnText: t('becomeAnAffiliate'),
        cardContent: [
          {
            headerIcon: <ImageIcon />,
            headerText: t('bonusBoosts'),
            bodyText: t('loremIpsumShortText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('rafflesAndRaces'),
            bodyText: t('loremIpsumShortText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('promotions'),
            bodyText: t('loremIpsumShortText'),
          },
          {
            headerIcon: <ImageIcon />,
            headerText: t('highReturnToPlayerRTP'),
            bodyText: t('loremIpsumShortText'),
          },
        ],
      },
    ],
  },

  sportsMockData: {
    sportSubCategoryId: 1,
    sportsGames: [
      {
        id: 1,
        sportName: 'Soccer - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/5140/5140285.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/5140/5140285.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+50',
      },
      {
        id: 2,
        sportName: 'American Football - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/6723/6723043.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/6723/6723043.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+12',
      },
      {
        id: 3,
        sportName: 'Cricket - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/11699/11699435.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/11699/11699435.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+12',
      },
      {
        id: 4,
        sportName: 'Soccer - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/5140/5140285.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/5140/5140285.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+50',
      },
      {
        id: 5,
        sportName: 'American Football - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/6723/6723043.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/6723/6723043.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+12',
      },
      {
        id: 6,
        sportName: 'Cricket - Int. Friendly Games',
        teamNameA: 'Team Alpha',
        teamImgA: `https://cdn-icons-png.flaticon.com/512/11699/11699435.png`,
        teamNameB: 'Team Beta',
        teamImgB: `https://cdn-icons-png.flaticon.com/512/11699/11699435.png`,
        scoreText: '2 : 1',
        scoreSubtext: 'Half Time',
        oddsList: [
          { text: 'Win A', value: 1.65 },
          { text: 'Draw', value: 3.2 },
          { text: 'Win B', value: 2.45 },
        ],
        oddsMarketsCount: '+12',
      },
    ],
  },
});

export default landingPageTextContent;
