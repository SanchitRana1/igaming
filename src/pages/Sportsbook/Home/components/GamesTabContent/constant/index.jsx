import React from 'react';
import DiamondIcon from '../../../../../../assets/icons/Diamond';
import i18n from '../../../../../../translation';

const { t } = i18n;
const imgPath = '/assets/images/stock-images/';

const sportsbookPageTabsTextContent = {
  sportsbookLobbyGamesContent: [
    {
      headingIcon: <DiamondIcon />,
      headingText: t('topSports'),
      viewAllBtnText: t('viewAll'),
    },
  ],

  sportsbookOddsData: [
    {
      title: 'WTA Brisbane, Australia Women Singles',
      oddsContent: [
        {
          oddsDateTimeText: 'Fri, Jan 03 10:30 AM',
          oddsMarketName: 'Winner',
          oddsTeamNameA: 'Rublev, Andrey',
          oddsTeamNameB: 'Marozsan, Fabian',
          oddsValueTeamA: '1.24',
          oddsValueTeamB: '3.90',
          oddsMarketCount: '+20',
        },
        {
          oddsDateTimeText: 'Fri, Jan 03 10:30 AM',
          oddsMarketName: 'Winner',
          oddsTeamNameA: 'Rublev, Andrey',
          oddsTeamNameB: 'Marozsan, Fabian',
          oddsValueTeamA: '1.24',
          oddsValueTeamB: '3.90',
          oddsMarketCount: '+20',
        },
      ],
    },
    {
      title: 'WTA Brisbane, Australia Women Singles',
      oddsContent: [
        {
          oddsDateTimeText: 'Fri, Jan 03 10:30 AM',
          oddsMarketName: 'Winner',
          oddsTeamNameA: 'Rublev, Andrey',
          oddsTeamNameB: 'Marozsan, Fabian',
          oddsValueTeamA: '1.24',
          oddsValueTeamB: '3.90',
          oddsMarketCount: '+20',
        },
      ],
    },
  ],
};

export const SPORTS_DATA = [
  {
    sportId: '173',
    name: 'Soccer',
  },
  {
    sportId: '11',
    name: 'Baseball',
  },
  {
    sportId: '12',
    name: 'Basketball',
  },
  {
    sportId: '29',
    name: 'Cricket',
  },
  {
    sportId: '193',
    name: 'Tennis',
  },
];

const sportIconsMap = {
  333: 'soccer.webp',
  11: 'baseball.webp',
  12: 'basketball.webp',
  188: 'cricket.webp',
  193: 'tennis.webp',
};

export const getSportImageById = (sportId) =>
  `${imgPath}sportsbook-game-img-${sportIconsMap[sportId] || 'default.webp'}`;

export default sportsbookPageTabsTextContent;
