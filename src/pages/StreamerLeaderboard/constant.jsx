const imgPath = '/assets/images/stock-images/';

const streamerLeaderboardData = {
  topStreamerLeaderboard: [
    {
      rank: 1,
      badgeImg: `${imgPath}leaderboard-level-img-01.webp`,
      nameText: 'Ricky Smith',
      wageredAmount: '$9,307.52',
      rewardAmount: '$6,093.33',
      isWinner: true,
    },
    {
      rank: 2,
      badgeImg: `${imgPath}leaderboard-level-img-02.webp`,
      nameText: 'Ricky Smith',
      wageredAmount: '$9,307.52',
      rewardAmount: '$6,093.33',
    },
    {
      rank: 3,
      badgeImg: `${imgPath}leaderboard-level-img-03.webp`,
      nameText: 'Ricky Smith',
      wageredAmount: '$9,307.52',
      rewardAmount: '$6,093.33',
    },
  ],

  columns: [
    {
      id: 'place',
      label: 'Place',
      align: 'left',
    },
    {
      id: 'username',
      label: 'Username',
      align: 'left',
    },
    {
      id: 'reward',
      label: 'Reward',
      align: 'left',
    },
    {
      id: 'wagered',
      label: 'Wagered',
      align: 'left',
    },
  ],

  data: [
    {
      place: '#5',
      username: 'PartialFX',
      reward: '$5,835.60',
      wagered: '$6,794.88',
    },
    {
      place: '#5',
      username: 'PartialFX',
      reward: '$5,835.60',
      wagered: '$6,794.88',
    },
    {
      place: '#5',
      username: 'PartialFX',
      reward: '$5,835.60',
      wagered: '$6,794.88',
    },
  ],
};

export default streamerLeaderboardData;
