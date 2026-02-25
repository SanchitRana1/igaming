const imgPath = '/assets/images/stock-images/';

const environment = import.meta.env.VITE_APP_ENVIRONMENT;

const promoBannerTextContent = (lang) => ({
  casinoPromoBannerContent: {
    cardContent: [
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
        bannerImg: `${imgPath}casino-promo-banner-img-001-${lang}.webp`,
        redirectUrl: environment === 'production' ? 'view-all/73' : 'view-all/56',
      },
      {
        bannerImg: `${imgPath}casino-sports-promo-banner-img-001.webp`,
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
        bannerImg: `${imgPath}casino-promo-banner-img-002-${lang}.webp`,
        redirectUrl: '/leaderboard',
      },
      {
        // labelText: 'Promo',
        // titleText: 'Weekly Race',
        // paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-casino-img-01.webp`,
        // bannerImg: `${imgPath}casino-promo-banner-img-01.webp`,
        bannerImg: `${imgPath}casino-promo-banner-img-003-${lang}.webp`,
        redirectUrl: '/casino/view-all/56',
      },
      {
        bannerImg: `${imgPath}casino-promo-banner-img-004-${lang}.webp`,
        redirectUrl: '/vip',
      },
      {
        bannerImg: `${imgPath}casino-promo-banner-img-005-${lang}.webp`,
        redirectUrl: '/promotions/transfer-promotion',
      },
      {
        bannerImg: `${imgPath}casino-promo-banner-img-006-${lang}.webp`,
        redirectUrl: '/vip',
      },
    ],
  },

  sportsbookPromoBannerContent: {
    cardContent: [
      {
        // labelText: 'Promo',
        // titleText: 'Weekly Race',
        // paraText: 'Compete in our weekly race and win big! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-01.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-01.webp`,
        bannerImg: `${imgPath}casino-sports-promo-banner-img-001.webp`,
        redirectUrl: '/affiliate',
      },
      {
        // labelText: 'Promo',
        // titleText: 'Deposit Bonus',
        // paraText: 'Deposit bonus message Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-02.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-02.webp`,
        bannerImg: `${imgPath}casino-promo-banner-img-003-${lang}.webp`,
        redirectUrl: '/casino',
      },
      {
        // labelText: 'Promo',
        // titleText: 'VIP Club',
        // paraText: 'Experience the ultimate level progression! Win a share in $50,000 Every week',
        // textBtnText: 'Read More',
        // btnText: 'Play Now',
        // cardContentImg: `${imgPath}promo-sportsbook-img-03.webp`,
        // bannerImg: `${imgPath}sports-promo-banner-img-03.webp`,
        bannerImg: `${imgPath}sports-promo-banner-img-001-${lang}.webp`,
        redirectUrl: '/promotions',
      },
    ],
  },
});

export default promoBannerTextContent;
