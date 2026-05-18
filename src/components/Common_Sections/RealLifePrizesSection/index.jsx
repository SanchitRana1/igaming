import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomHeading from '../../Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '../LandingSimpleBannerSection';
import realLifePrizesBannerContent from './constant';
import RealLifePrizesWrapper from './style';

const RealLifePrizesSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { headingText, titleText, paraText, characterImgSrc, bgImgSrc, bgMobileImgSrc } = realLifePrizesBannerContent();

  return (
    <RealLifePrizesWrapper className="real-life-prizes-wrapper">
      <Box className="real-life-prizes-section">
        <Box className="real-life-prizes-wrap">
          <CustomHeading headingText={headingText} />

          <LandingSimpleBannerSection
            titleText={titleText}
            paraText={paraText}
            characterImgSrc={characterImgSrc}
            bgImgSrc={isMobile ? null : bgImgSrc}
            bgMobileImgSrc={isMobile ? bgMobileImgSrc : null}
            isButtonVisible={false}
          />
        </Box>
      </Box>
    </RealLifePrizesWrapper>
  );
};

export default RealLifePrizesSection;
