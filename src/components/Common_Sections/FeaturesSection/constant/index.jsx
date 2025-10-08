import i18n from '../../../../translation';

const { t } = i18n;
const imgPath = '/assets/images/stock-images/';

const featuresContent = [
  {
    titleText: t('rewards'),
    paraText: t('beTheFirstToExperienceLatestGames'),
    btnText: t('claimNow'),
    cardImg: `${imgPath}feature-rewards.webp`,
    className: 'feature-card-large',
    link: '/rewards',
  },
  {
    titleText: t('vipClub'),
    paraText: t('beTheFirstToExperienceLatestGames'),
    btnText: t('joinNow'),
    cardImg: `${imgPath}feature-vip-club.webp`,
    className: 'feature-card-large',
    link: '/vip',
  },
  {
    titleText: t('promotions'),
    btnText: t('playNow'),
    cardImg: `${imgPath}feature-promotions.webp`,
    link: '/promotions',
  },
  {
    titleText: t('bonuses'),
    btnText: t('claimNow'),
    cardImg: `${imgPath}feature-bonuses.webp`,
    link: '/rewards',
  },
  {
    titleText: t('betskiLeaderboard'),
    btnText: t('earnXP'),
    cardImg: `${imgPath}feature-races.webp`,
    link: '/leaderboard',
  },
  {
    titleText: t('token'),
    btnText: t('buyNow'),
    cardImg: `${imgPath}feature-tokens.webp`,
    link: 'https://invest.betski.com',
  },
];

export default featuresContent;
