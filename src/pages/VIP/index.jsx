import React from 'react';
import { Box } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import VIPRanking from './components/VIPRanking';
import RankingIcon from '../../assets/icons/Ranking';
import vipPageTextContent from './constant';
import VIPWrapper from './style';

const VIPPage = () => (
  <VIPWrapper className="vip-wrapper">
    <Box className="vip-page-wrap">
      <Box className="vip-section">
        <Box className="vip-wrap">
          <CustomSectionHeading headingIcon={<RankingIcon />} headingText="VIP" />

          <LandingSimpleBannerSection
            titleText={vipPageTextContent.vipBannerContent.titleText}
            paraText={vipPageTextContent.vipBannerContent.paraText}
            characterImgSrc={vipPageTextContent.vipBannerContent.characterImgSrc}
            bgImgSrc={vipPageTextContent.vipBannerContent.bgImgSrc}
            isButtonVisible={false}
          />

          <VIPRanking />
        </Box>
      </Box>
    </Box>
  </VIPWrapper>
);

export default VIPPage;
