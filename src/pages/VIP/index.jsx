import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import VIPRanking from './components/VIPRanking';
import RankingIcon from '../../assets/icons/Ranking';
import VIPPerks from './components/VIPPerks';
import FAQSection from '../../components/Common_Sections/FAQSection';
import vipPageTextContent from './constant';
import VIPWrapper from './style';

const VIPPage = () => {
  const { characterImgSrc, bgImgSrc, titleText, paraText, btnText, customContent } =
    vipPageTextContent.vipBannerContent;
  const { headingText, faqAccordionData } = vipPageTextContent.faqTextContent;

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className="vip-page-wrap">
        <Box className="vip-section">
          <Box className="vip-wrap">
            <CustomSectionHeading headingIcon={<RankingIcon />} headingText="VIP" />

            <LandingSimpleBannerSection
              characterImgSrc={characterImgSrc}
              bgImgSrc={bgImgSrc}
              buttonType="secondary"
              // IF Logout pass this
              titleText={titleText}
              paraText={paraText}
              btnText={btnText}
              // IF login pass this
              customContent={customContent}
            />

            <Box className="vip-steps-grid-box">
              {vipPageTextContent.vipStepsContent.map((step, index) => (
                <Box key={index} className="vip-step-card">
                  <Box className="text-box">
                    <Typography variant="body1" className="vip-step-label-text">
                      {step.labelText}
                    </Typography>
                    <Typography variant="h5" className="vip-step-text">
                      {step.text}
                    </Typography>
                  </Box>

                  <Box className="icon-box">{step.icon}</Box>
                </Box>
              ))}
            </Box>

            <VIPRanking />

            <VIPPerks />

            <FAQSection headingText={headingText} faqAccordionData={faqAccordionData} />
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPPage;
