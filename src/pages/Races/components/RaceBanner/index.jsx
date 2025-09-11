import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import racesPageTextContent from '../../constant';
import RaceBannerWrapper from './style';

const RaceBanner = ({ customContent }) => {
  const theme = useTheme();
  const { characterImgSrc, bgImgSrc } = racesPageTextContent.raceBannerContent;
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <RaceBannerWrapper className="races-banner-wrapper">
      <Box className="races-banner-section">
        <Box className="races-banner-wrap">
          <LandingSimpleBannerSection
            characterImgSrc={isMobileScreen ? null : characterImgSrc}
            bgImgSrc={bgImgSrc}
            customContent={customContent}
          />
        </Box>
      </Box>
    </RaceBannerWrapper>
  );
};

export default RaceBanner;
