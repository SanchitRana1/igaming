import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import FAQSection from '../../../../components/Common_Sections/FAQSection';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import PromotionDetailsTextContent from './constant';
import { BackButtonWrapper } from '../../../../style';
import PromotionContentWrapper from './style';

const PromotionContent = () => {
  const { contentLoading, promotionsContent } = usePromotionsContent();
  const navigate = useNavigate();

  return (
    <PromotionContentWrapper className="promotion-content-wrapper">
      <Box className="promotions-content-page-wrap">
        <Box className="promotion-content-section">
          <Box className="promotion-content-wrap">
            {contentLoading ? (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: 'auto',
                  minHeight: '100px',
                }}
              >
                <CircularProgress />
              </Box>
            ) : (
              <Box className="promotion-content-box" onClick={() => navigate(promotionsContent?.redirectUrl)}>
                <BackButtonWrapper className="back-btn-wrapper">
                  <CustomButtonIcon buttonType="tertiary" onClick={() => navigate(-1)}>
                    <ArrowLeftIcon />
                  </CustomButtonIcon>

                  <CustomBreadcrumbs
                    maxItems={3}
                    items={[
                      { label: 'Promotions', href: '/promotions' },
                      { label: 'Promotions Name', href: '/promotions name' },
                    ]}
                  />
                </BackButtonWrapper>

                <Box className="promotion-details-box">
                  <Box className="img-box">
                    <img src={promotionsContent?.imageUrl} alt="Promotion" />
                  </Box>
                </Box>

                <CustomButton
                  buttonType="primary"
                  sx={{
                    marginTop: '10px',
                    marginBottom: '10px',
                  }}
                >
                  {promotionsContent?.btnText || 'New Feature'}
                </CustomButton>
                <Typography variant="h5" className="title">
                  {promotionsContent?.name}
                </Typography>
                <FAQSection faqAccordionData={PromotionDetailsTextContent.faqAccordionData} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromotionContentWrapper>
  );
};

export default PromotionContent;
