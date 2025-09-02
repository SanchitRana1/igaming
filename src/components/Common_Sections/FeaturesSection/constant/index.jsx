const imgPath = '/assets/images/stock-images/';

const featuresContent = [
  {
    titleText: 'Rewards',
    paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Claim Now',
    cardImg: `${imgPath}feature-rewards.webp`,
    className: 'feature-card-large',
    link: '/rewards',
  },
  {
    titleText: 'VIP Club',
    paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Join Now',
    cardImg: `${imgPath}feature-vip-club.webp`,
    className: 'feature-card-large',
    link: '/vip',
  },
  {
    titleText: 'Promotions',
    // paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Play Now',
    cardImg: `${imgPath}feature-promotions.webp`,
    link: '/promotions',
  },
  {
    titleText: 'Bonuses',
    // paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Claim Now',
    cardImg: `${imgPath}feature-bonuses.webp`,
    link: '/rewards',
  },
  {
    titleText: 'Betski Leaderboard',
    // paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Earn XP',
    cardImg: `${imgPath}feature-races.webp`,
    link: '/weekly-races',
  },
  {
    titleText: 'Token',
    // paraText: 'Be the First to Experience Our LatestGames!',
    btnText: 'Buy Now',
    cardImg: `${imgPath}feature-tokens.webp`,
    link: 'https://invest.betski.com',
  },
];

export default featuresContent;
