import React from 'react';
import { Box } from '@mui/material';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import RaceBannerWrapper from './style';
import racesPageTextContent from '../../../Races/constant';

const LeaderboardBanner = ({ customContent }) => {
  const { bgImgSrc } = racesPageTextContent.raceBannerContent;

  return (
    <RaceBannerWrapper className="races-banner-wrapper">
      <Box className="races-banner-section">
        <Box className="races-banner-wrap">
          <LandingSimpleBannerSection
            // characterImgSrc={characterImgSrc}
            bgImgSrc={bgImgSrc}
            customContent={customContent}
          />
        </Box>
      </Box>
    </RaceBannerWrapper>
  );
};

export default LeaderboardBanner;
