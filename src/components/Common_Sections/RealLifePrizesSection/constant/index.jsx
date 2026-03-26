import { getLocalizedImageSrc } from '@helpers/helper';

const imgPath = '/assets/images/stock-images/';

const realLifePrizesBannerContent = () => ({
  // headingText: 'Real Life Prizes',
  // titleText: 'Real Life Prizes',
  // paraText:
  //   'Unlock ultra-luxury rewards through the VIP journey. The more you play, the closer you get to your dream lifestyle.',
  // characterImgSrc: `${imgPath}real-life-prizes-banner-character-img-01.webp`,
  bgImgSrc: getLocalizedImageSrc(`${imgPath}real-life-prizes-banner-img.webp`),
  bgMobileImgSrc: getLocalizedImageSrc(`${imgPath}mobile-real-life-prizes-banner-img.webp`),
});

export default realLifePrizesBannerContent;
