import React from 'react';
import { Box } from '@mui/material';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import weeklyRacesPageTextContent from '../../constant';
import WeeklyRaceBannerWrapper from './style';

const WeeklyRaceBanner = () => {
  const { characterImgSrc, bgImgSrc, customContent } = weeklyRacesPageTextContent.weeklyRaceBannerContent;

  return (
    <WeeklyRaceBannerWrapper className="weekly-races-banner-wrapper">
      <Box className="weekly-races-banner-section">
        <Box className="weekly-races-banner-wrap">
          <LandingSimpleBannerSection
            characterImgSrc={characterImgSrc}
            bgImgSrc={bgImgSrc}
            customContent={customContent}
          />
        </Box>
      </Box>
    </WeeklyRaceBannerWrapper>
  );
};

export default WeeklyRaceBanner;
