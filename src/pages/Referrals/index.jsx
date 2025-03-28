import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import ReferralLinkSection from '../../components/Common_Sections/ReferralLinkSection';
import ReferralStepsDemoSection from '../../components/Common_Sections/ReferralStepsDemoSection';
import affiliatePageTextContent from '../Affiliate/constant';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import AffiliateIcon from '../../assets/icons/Affiliate';
import { copyToClipboard } from '../../helpers/helper';
import { openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';
import ReferralsWrapper from './style';

const ReferralsSection = () => {
  const { userData } = useSelector((state) => state.profile);
  const { t } = useTranslation();

  const { referralLinkContent } = affiliatePageTextContent;
  const handleCopyCode = (e) => {
    const isCopySuccessfull = copyToClipboard(e);
    if (isCopySuccessfull) {
      openSuccessToaster({ message: t('adressCopied') });
    }
    return null;
  };
  return (
    <ReferralsWrapper className="referrals-wrapper">
      <Box className="referrals-page-wrap">
        <Box className="referrals-section">
          <Box className="referrals-wrap">
            <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText="Refer A Friends" />

            <ReferralLinkSection
              titleText={referralLinkContent.titleText}
              referralLinkText={(userData && userData?.uuid) || ''}
              btnText={referralLinkContent.btnText}
              onClick={handleCopyCode}
            />
            <ReferralStepsDemoSection />
          </Box>
        </Box>
      </Box>
    </ReferralsWrapper>
  );
};

export default ReferralsSection;
