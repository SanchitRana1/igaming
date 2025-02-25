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

export default sportsbookPageTabsTextContent;
