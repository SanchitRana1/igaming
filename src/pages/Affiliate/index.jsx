import React from 'react';
import { Box } from '@mui/material';
import AffiliateWrapper from './style';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import AffiliateIcon from '../../assets/icons/Affiliate';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import affiliatePageTextContent from './constant';
import ReferralLinkSection from '../../components/Common_Sections/ReferralLinkSection';
import ReferralStepsDemoSection from '../../components/Common_Sections/ReferralStepsDemoSection';
import FAQSection from '../../components/Common_Sections/FAQSection';

const Affiliate = () => {
  const { landingSimpleBannerContent, referralLinkContent } = affiliatePageTextContent;

  return (
    <AffiliateWrapper>
      <Box className="affiliate-page-wrap">
        <Box className="affiliate-section">
          <Box className="affiliate-wrap">
            <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText="Affiliate" />

            <LandingSimpleBannerSection
              titleText={landingSimpleBannerContent.content[0].titleText}
              paraText={landingSimpleBannerContent.content[0].paraText}
              bgImgSrc={landingSimpleBannerContent.content[0].bgImgSrc}
              statisticsData={landingSimpleBannerContent.content[0].statisticsData}
              isButtonVisible={false}
            />

            <ReferralLinkSection
              titleText={referralLinkContent.titleText}
              referralLinkText={referralLinkContent.referralLinkText}
              btnText={referralLinkContent.btnText}
            />

            <ReferralStepsDemoSection />

            <FAQSection />
          </Box>
        </Box>
      </Box>
    </AffiliateWrapper>
  );
};

export default Affiliate;
