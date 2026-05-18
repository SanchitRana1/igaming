const imgPath = '/assets/images/stock-images/';

const featuresContent = (t) => [
  {
    titleText: t('rewards'),
    paraText: t('beTheFirstToExperienceLatestGames'),
    btnText: t('claimNow'),
    cardImg: `${imgPath}new-feature-rewards.webp`,
    className: 'feature-card-large',
    link: '/rewards',
  },
  {
    titleText: t('vipClub'),
    paraText: t('beTheFirstToExperienceLatestGames'),
    btnText: t('joinNow'),
    cardImg: `${imgPath}new-feature-vip-club.webp`,
    className: 'feature-card-large',
    link: '/vip',
  },
  {
    titleText: t('promotions'),
    btnText: t('playNow'),
    cardImg: `${imgPath}new-feature-promotions.webp`,
    link: '/promotions',
  },
  {
    titleText: t('bonuses'),
    btnText: t('claimNow'),
    cardImg: `${imgPath}new-feature-bonuses.webp`,
    link: '/rewards',
  },
  {
    titleText: t('betskiLeaderboard'),
    btnText: t('earnXP'),
    cardImg: `${imgPath}new-feature-leaderboard.webp`,
    link: '/leaderboard',
  },
  {
    titleText: t('token'),
    btnText: t('buyNow'),
    cardImg: `${imgPath}new-feature-tokens.webp`,
    link: 'https://invest.betski.com',
  },
];

export default featuresContent;
