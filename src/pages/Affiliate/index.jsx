import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AffiliateWrapper from './style';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import AffiliateIcon from '../../assets/icons/Affiliate';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import affiliatePageTextContent from './constant';
import ReferralLinkSection from '../../components/Common_Sections/ReferralLinkSection';
import ReferralStepsDemoSection from '../../components/Common_Sections/ReferralStepsDemoSection';
import FAQSection from '../../components/Common_Sections/FAQSection';
import { openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { copyToClipboard } from '../../helpers/helper';

const Affiliate = () => {
  const { landingSimpleBannerContent, referralLinkContent } = affiliatePageTextContent;
  const { t } = useTranslation();

  const handleCopyCode = (e) => {
    const isCopySuccessfull = copyToClipboard(e);
    if (isCopySuccessfull) {
      openSuccessToaster({ message: t('adressCopied') });
    }
    return null;
  };
  return (
    <AffiliateWrapper className="affiliate-wrapper">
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
              onClick={handleCopyCode}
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
