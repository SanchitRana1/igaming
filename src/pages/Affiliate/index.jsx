import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomHeading from '@component/Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '@component/Common_Sections/LandingSimpleBannerSection';
import FAQSection from '@component/Common_Sections/FAQSection';
import AffiliateIcon from '@assets/icons/Affiliate';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import affiliatePageTextContent from './constant';
import AffiliateWrapper from './style';

const Affiliate = () => {
  const { headingText, faqAccordionData } = affiliatePageTextContent.faqTextContent;
  const { titleText, paraText, characterImgSrc, bgImgSrc, btnText, bgCircle } =
    affiliatePageTextContent.affiliateStepsContent;

  return (
    <AffiliateWrapper className="affiliate-wrapper">
      <Box className="affiliate-page-wrap">
        <Box className="affiliate-section">
          <Box className="affiliate-wrap">
            <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText="Affiliate" />

            <Box className="affiliate-steps-grid-box">
              {affiliatePageTextContent.affiliateStatisticsContent.map((step, index) => (
                <Box key={index} className="affiliate-step-card">
                  <Box className="text-box">
                    <Typography variant="body1" className="affiliate-step-label-text">
                      {step.labelText}
                    </Typography>
                    <Typography variant="h5" className="affiliate-step-text">
                      {step.text}
                    </Typography>
                  </Box>

                  <Box className="icon-box">{step.icon}</Box>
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
            />

            <Box className="affiliate-details-box">
              <CustomHeading headingText={affiliatePageTextContent.commissionStructureContent.headingText} />

              <Box className="affiliate-details-grid-box">
                {affiliatePageTextContent.commissionStructureContent.data.map((item) => (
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
              <CustomHeading headingText={affiliatePageTextContent.moreInformationContent.headingText} />

              <Box className="affiliate-details-grid-box">
                {affiliatePageTextContent.moreInformationContent.data.map((item) => (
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
          </Box>
        </Box>
      </Box>
    </AffiliateWrapper>
  );
};

export default Affiliate;
