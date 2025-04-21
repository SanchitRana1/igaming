import React from 'react';
import LandingSimpleBannerSection from '../../LandingSimpleBannerSection';

const imgPath = '/assets/images/stock-images/';

const openSignUpPopup = () => {
  console.log('Sign up clicked');
};
const isLoggedIn = false;

const bannerData = [
  {
    id: 1,
    bannerCardContent: (
      <LandingSimpleBannerSection
        titleText="Watch and bet on the biggest events across sports and beyond"
        btnText="Register"
        characterImgSrc={`${imgPath}landing-betski-banner-character-img-01.webp`}
        bgCircle="var(--secondaryMain-1000)"
        bgImgSrc={`${imgPath}landing-betski-banner-bg-img-01.webp`}
        onClick={openSignUpPopup}
        isButtonVisible={!isLoggedIn}
        buttonType="secondary"
      />
    ),
  },
  {
    id: 2,
    bannerCardContent: (
      <LandingSimpleBannerSection
        titleText="Thousands of thrilling games. Thousands of ways to win big."
        btnText="Register"
        characterImgSrc={`${imgPath}landing-betski-banner-character-img-02.webp`}
        bgCircle="var(--primaryMain-1000)"
        bgImgSrc={`${imgPath}landing-betski-banner-bg-img-02.webp`}
        onClick={openSignUpPopup}
        isButtonVisible={!isLoggedIn}
        buttonType="secondary"
      />
    ),
  },
];

const LandingBannerSliderTextContent = {
  landingSimpleBannerContent: {
    content: bannerData,
  },
};

export default LandingBannerSliderTextContent;
