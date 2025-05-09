import React from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import LandingSimpleBannerSection from '@component/Common_Sections/LandingSimpleBannerSection';
import ReferralStepsDemoSection from '@component/Common_Sections/ReferralStepsDemoSection';
import { openSuccessToaster, openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import ReferralLinkSection from '@component/Common_Sections/ReferralLinkSection';
import FAQSection from '@component/Common_Sections/FAQSection';
import AffiliateIcon from '@assets/icons/Affiliate';
import { copyToClipboard } from '@helpers/helper';
import { useSelector } from 'react-redux';
import affiliatePageTextContent from './constant';
import AffiliateWrapper from './style';
import { registerAffiliateService } from '../../network/services/affiliate.service';

const Affiliate = () => {
  const profile = useSelector((state) => state.profile);
  const { landingSimpleBannerContent, referralLinkContent, becomeAffiliatePartner } = affiliatePageTextContent;
  const { t } = useTranslation();

  const handleCopyCode = (e) => {
    const isCopySuccessfull = copyToClipboard(e);
    if (isCopySuccessfull) {
      openSuccessToaster({ message: t('addressCopied') });
    }
    return null;
  };

  const handleBecomAffiliateClick = async () => {
    try {
      await registerAffiliateService();
      openSuccessToaster({ message: 'Affiliation Request sent successfully' });
    } catch (error) {
      openErrorToaster({ message: error.message });
    }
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
            {profile &&
            profile?.userData?.btag &&
            profile?.userData?.userAffiliate?.isActive &&
            profile?.userData?.userAffiliate?.status === 'approved' ? (
              <ReferralLinkSection
                titleText={referralLinkContent.titleText}
                referralLinkText={`${window.location.origin}/?btag=${profile?.userData?.btag}`}
                btnText={referralLinkContent.btnText}
                onClick={handleCopyCode}
              />
            ) : (
              <ReferralLinkSection
                titleText={becomeAffiliatePartner.titleText}
                btnText={profile && !profile?.userData?.btag ? becomeAffiliatePartner.btnText : ''}
                onClick={handleBecomAffiliateClick}
              />
            )}
            <ReferralStepsDemoSection />

            <FAQSection />
          </Box>
        </Box>
      </Box>
    </AffiliateWrapper>
  );
};

export default Affiliate;
