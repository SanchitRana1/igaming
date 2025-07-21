import React from 'react';
import { Box } from '@mui/material';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '../../../../components/Common_Sections/LandingSimpleBannerSection';
import vipPageTextContent from '../../constant';
import VIPMillionDollarClubWrapper from './style';

const VIPMillionDollarClub = () => {
  const { headingText, titleText, paraText, characterImgSrc, bgImgSrc } =
    vipPageTextContent.vipMillionDollarClubBannerContent;

  return (
    <VIPMillionDollarClubWrapper className="vip-million-dollar-club-wrapper">
      <Box className="vip-million-dollar-club-section">
        <Box className="vip-million-dollar-club-wrap">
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
    </VIPMillionDollarClubWrapper>
  );
};

export default VIPMillionDollarClub;
