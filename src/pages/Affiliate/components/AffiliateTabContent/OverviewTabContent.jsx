import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import LandingSimpleBannerSection from '@component/Common_Sections/LandingSimpleBannerSection';
import CustomHeading from '@component/Common_UI/CustomHeading/CustomHeading';
import FAQSection from '@component/Common_Sections/FAQSection';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { getAffiliatePageTextContent } from '../../constant';
import AffiliateTabContentWrapper from './style';

const OverviewTabContent = ({ setActiveTab }) => {
  const { t } = useTranslation();
  const userDataFromUser = useSelector((state) => state.user?.userData);
  const userDataFromProfile = useSelector((state) => state.profile?.userData);
  const isLoggedIn = useSelector((state) => state.auth?.isLoggedIn);
  const authLoginData = useSelector((state) => state.auth?.loginData);
  const affiliateDetails = useSelector((state) => state.affiliate?.affiliateDetails);

  const userData = userDataFromUser || userDataFromProfile || authLoginData;
  const currentContent = getAffiliatePageTextContent(affiliateDetails);
  const { headingText, faqAccordionData } = currentContent.faqTextContent;
  const { titleText, paraText, characterImgSrc, bgImgSrc, btnText, bgCircle } = currentContent.affiliateStepsContent;

  const generateReferralLink = () => {
    const currentDomain = window.location.origin;

    if (!isLoggedIn || !userData) {
      return `${currentDomain}?r=${t('yourReferralCode')}`;
    }

    const username = userData?.userName;

    return `${currentDomain}?r=${username}`;
  };

  const handleCopyLink = () => {
    const referralLink = generateReferralLink();
    navigator.clipboard.writeText(referralLink);
  };

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box className="link-share-wrap">
        <Box className="link-share-box">
          <Box className="text-box">
            <Typography variant="h3" className="title-text">
              {t('shareYourLink')}
            </Typography>
            <Typography variant="body1" className="para-text">
              {t('earnLifetimeCommission')}{' '}
              <Typography component="span" className="link-text">
                {t('termsAndConditions')}
              </Typography>
            </Typography>
          </Box>

          <Box className="link-share-form-box">
            <CustomTextField
              inputType="textField"
              value={generateReferralLink()}
              InputProps={{
                readOnly: true,
              }}
            />
            <CustomButton buttonType="primary" onClick={handleCopyLink}>
              {t('copyLink')}
            </CustomButton>
          </Box>
        </Box>

        <Box className="img-box">
          <img src="/assets/images/stock-images/affiliate-overview-img-1.webp" alt={t('affiliate')} />
        </Box>
      </Box>

      <Box className="affiliate-steps-grid-box">
        {currentContent.affiliateStatisticsContent.map((step, index) => (
          <Box key={index} className="affiliate-step-card">
            <Box className="text-box">
              {step.labelText && (
                <Typography variant="body1" className="affiliate-step-label-text">
                  {step.labelText}
                </Typography>
              )}
              {step.text && (
                <Typography variant="h5" className="affiliate-step-text">
                  {step.text}
                </Typography>
              )}
            </Box>

            {step.icon && <Box className="icon-box">{step.icon}</Box>}
          </Box>
        ))}
      </Box>

      <LandingSimpleBannerSection
        titleText={titleText}
        paraText={paraText}
        characterImgSrc={characterImgSrc}
        bgImgSrc={bgImgSrc}
        btnText={btnText}
        bgCircle={bgCircle}
        onClick={() => setActiveTab(2)}
      />

      <Box className="affiliate-details-box">
        <CustomHeading headingText={currentContent.commissionStructureContent.headingText} />

        <Box className="affiliate-details-grid-box">
          {currentContent.commissionStructureContent.data.map((item) => (
            <Box key={item.id} className="affiliate-details-card">
              {item.icon && (
                <Box className="img-box">
                  <img src={item.icon} alt={item.title} />
                </Box>
              )}

              <Box className="text-box">
                {item.titleText && (
                  <Typography variant="h6" className="title-text">
                    {item.titleText}
                  </Typography>
                )}
                {item.descriptionText && (
                  <Typography variant="body1" className="para-text">
                    {item.descriptionText}
                  </Typography>
                )}
                {item.inputText && (
                  <Typography variant="h6" className="input-text">
                    {item.inputText}
                  </Typography>
                )}
                {item.btnText && <CustomButton buttonType="primary">{item.btnText}</CustomButton>}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className="affiliate-details-box">
        <CustomHeading headingText={currentContent.moreInformationContent.headingText} />

        <Box className="affiliate-details-grid-box">
          {currentContent.moreInformationContent.data.map((item) => (
            <Box key={item.id} className="affiliate-details-card">
              {item.icon && (
                <Box className="img-box">
                  <img src={item.icon} alt={item.title} />
                </Box>
              )}

              <Box className="text-box">
                {item.titleText && (
                  <Typography variant="h6" className="title-text">
                    {item.titleText}
                  </Typography>
                )}
                {item.descriptionText && (
                  <Typography variant="body1" className="para-text">
                    {item.descriptionText}
                  </Typography>
                )}
                {item.inputText && (
                  <Typography variant="h6" className="input-text">
                    {item.inputText}
                  </Typography>
                )}
                {item.btnText && <CustomButton buttonType="primary">{item.btnText}</CustomButton>}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <FAQSection headingText={headingText} faqAccordionData={faqAccordionData} />
    </AffiliateTabContentWrapper>
  );
};

export default OverviewTabContent;
