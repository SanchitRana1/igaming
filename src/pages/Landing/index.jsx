import React from 'react';
import { Box } from '@mui/material';
import LandingBannerSection from '../../components/Common_Sections/LandingBannerSection';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import VIPSection from '../../components/Common_Sections/VIPSection';
import landingPageTextContent from './constant';
import useLandingHooks from './hooks/useLandingHooks';
import LandingWrapper from './style';

const Landing = () => {
  const { landingBannerContent, landingSimpleBannerContent, vipContent } = landingPageTextContent;
  const { openSignUpPopup, isLoggedIn } = useLandingHooks();

  return (
    <LandingWrapper>
      <Box className="landing-page-wrap">
        <Box className="landing-section">
          <Box className="landing-wrap">
            <LandingBannerSection
              titleText={landingBannerContent.titleText}
              btnText={landingBannerContent.btnText}
              imgSrcA={landingBannerContent.imgSrcA}
              imgSrcB={landingBannerContent.imgSrcB}
              onClick={openSignUpPopup}
              isButtonVisible={!isLoggedIn}
            />

            <LandingSimpleBannerSection
              titleText={landingSimpleBannerContent.content[0].titleText}
              btnText={landingSimpleBannerContent.content[0].btnText}
              characterImgSrc={landingSimpleBannerContent.content[0].characterImgSrc}
              bgCircle={landingSimpleBannerContent.content[0].bgCircle}
              bgImgSrc={landingSimpleBannerContent.content[0].bgImgSrc}
              onClick={openSignUpPopup}
              isButtonVisible={!isLoggedIn}
              buttonType="secondary"
            />

            <VIPSection titleText={vipContent.content[0].titleText} cardContent={vipContent.content[0].cardContent} />

            <LandingSimpleBannerSection
              titleText={landingSimpleBannerContent.content[1].titleText}
              btnText={landingSimpleBannerContent.content[1].btnText}
              characterImgSrc={landingSimpleBannerContent.content[1].characterImgSrc}
              bgCircle={landingSimpleBannerContent.content[1].bgCircle}
              bgImgSrc={landingSimpleBannerContent.content[1].bgImgSrc}
              onClick={openSignUpPopup}
              isButtonVisible={!isLoggedIn}
              buttonType="primary"
            />

            <VIPSection
              vipSectionRow
              titleText={vipContent.content[1].titleText}
              paraText={vipContent.content[1].paraText}
              btnText={vipContent.content[1].btnText}
              cardContent={vipContent.content[1].cardContent}
            />
          </Box>
        </Box>
      </Box>
    </LandingWrapper>
  );
};

export default Landing;
