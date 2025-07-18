import React from 'react';
import { Box } from '@mui/material';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import vipPageTextContent from '../../constant';
import RealLifePrizesWrapper from './style';

const RealLifePrizes = () => {
  const { headingText, titleText, paraText, characterImgSrc, bgImgSrc } =
    vipPageTextContent.realLifePrizesBannerContent;

  return (
    <RealLifePrizesWrapper className="real-life-prizes-wrapper">
      <Box className="real-life-prizes-section">
        <Box className="real-life-prizes-wrap">
          <CustomHeading headingText={headingText} />

          <LandingSimpleBannerSection
            titleText={titleText}
            paraText={paraText}
            characterImgSrc={characterImgSrc}
            bgImgSrc={bgImgSrc}
            isButtonVisible={false}
          />
        </Box>
      </Box>
    </RealLifePrizesWrapper>
  );
};

export default RealLifePrizes;
