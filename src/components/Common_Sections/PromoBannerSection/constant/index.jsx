import { getLocalizedImageSrc } from '@helpers/helper';

const imgPath = '/assets/images/stock-images/';

const environment = import.meta.env.VITE_APP_ENVIRONMENT;

const promoBannerTextContent = () => ({
  casinoPromoBannerContent: {
    cardContent: [
      // {
      //   bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-007.webp`),
      //   redirectUrl: '/promotions/evolution-cashdrop',
      // },
      // {
      //   // labelText: 'Promo',
      //   // titleText: 'Deposit Bonus',
      //   // paraText: 'Deposit bonus message Win a share in $50,000 Every week',
      //   // textBtnText: 'Read More',
      //   // btnText: 'Play Now',
      //   // cardContentImg: `${imgPath}promo-casino-img-02.webp`,
      //   bannerImg: `${imgPath}casino-promo-banner-img-02.webp`,
      //   redirectUrl: '/vip',
      // },
      {
        // bannerImg: `${imgPath}new-casino-promo-banner-img-001-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-001.webp`),
        redirectUrl: environment === 'production' ? 'view-all/73' : 'view-all/56',
      },
      {
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-0011.webp`),
        redirectUrl: '/affiliate',
      },
      {
        // labelText: 'Promo',
        // titleText: 'Weekly Race',
        // paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-casino-img-01.webp`,
        // bannerImg: `${imgPath}casino-promo-banner-img-04.webp`,
        // bannerImg: `${imgPath}new-casino-promo-banner-img-002-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-002.webp`),
        redirectUrl: '/leaderboard',
      },
      // {
      //   // labelText: 'Promo',
      //   // titleText: 'Weekly Race',
      //   // paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
      //   // textBtnText: 'Read More',
      //   // btnText: 'Play Now',
      //   // cardContentImg: `${imgPath}promo-casino-img-01.webp`,
      //   // bannerImg: `${imgPath}casino-promo-banner-img-01.webp`,
      //   bannerImg: `${imgPath}casino-promo-banner-img-003-${lang}.webp`,
      //   redirectUrl: '/casino/view-all/56',
      // },
      {
        // bannerImg: `${imgPath}new-casino-promo-banner-img-004-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-04.webp`),
        redirectUrl: '/vip',
      },
      {
        // bannerImg: `${imgPath}new-casino-promo-banner-img-005-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-005.webp`),
        redirectUrl: '/promotions/transfer-promotion',
      },
      {
        // bannerImg: `${imgPath}new-casino-promo-banner-img-006-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-006.webp`),
        redirectUrl: '/vip',
      },
      {
        // bannerImg: `${imgPath}new-casino-promo-banner-img-006-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-009.webp`),
        redirectUrl: '/rewards',
      },
    ],
  },

  sportsbookPromoBannerContent: {
    cardContent: [
      // {
      //   bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-promo-banner-img-008.webp`),
      //   redirectUrl: '/promotions/betski-champions',
      // },
      {
        bannerImg: getLocalizedImageSrc(`${imgPath}new-sports-promo-banner-img-0022.webp`),
        redirectUrl: '/sportsbook/176/5/18625',
      },
      {
        // labelText: 'Promo',
        // titleText: 'Weekly Race',
        // paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-01.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-01.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-casino-sports-promo-banner-img-0011.webp`),
        redirectUrl:
          '/sportsbook/event?matchId=261275&isLive=false&fromTab=2&sportId=176&tournamentId=18625&providerMatchId=sr:season:101177',
      },
      {
        // labelText: 'Promo',
        // titleText: 'Deposit Bonus',
        // paraText: 'Deposit bonus message Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-02.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-02.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}new-sports-promo-banner-22.webp`),
        redirectUrl: '/promotions/bet500get500',
      },
      {
        // labelText: 'Promo',
        // titleText: 'VIP Club',
        // paraText: 'Experience the ultimate level progression! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-03.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-03.webp`,
        // bannerImg: `${imgPath}new-sports-promo-banner-img-001-${lang}.webp`,
        bannerImg: getLocalizedImageSrc(`${imgPath}3x-banner.webp`),
        redirectUrl: '/promotions',
      },
    ],
  },
});

export default promoBannerTextContent;
