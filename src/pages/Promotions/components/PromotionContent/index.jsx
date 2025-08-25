import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import FAQSection from '../../../../components/Common_Sections/FAQSection';
import PromotionDetailsTextContent from './constant';
import ShieldIcon from '../../../../assets/icons/Shield';
import SettingIcon from '../../../../assets/icons/Setting';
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

                  <Box className="text-box">
                    <Typography variant="h5" className="title-text">
                      {promotionsContent?.name}
                    </Typography>

                    <Typography variant="body1" className="date-time-text">
                      <Typography component="span" className="live-label">
                        Live
                      </Typography>
                      Ends Aug 26, 2025, 12:30 PM
                    </Typography>

                    <Box className="inner-text-box">
                      <Typography variant="v6" className="inner-title-text">
                        <Box className="icon-box">
                          <ShieldIcon />
                        </Box>
                        <Typography>Premier League Protection!</Typography>
                      </Typography>
                      <Typography variant="body1" className="inner-para-text">
                        Did you back a team that scored first but then lost the game? We&#39;ve got you covered with our
                        Premier League Score Protection promotion!
                      </Typography>
                    </Box>

                    <Box className="inner-text-box">
                      <Typography variant="v6" className="inner-title-text">
                        <Box className="icon-box">
                          <SettingIcon />
                        </Box>
                        <Typography>How it works:</Typography>
                      </Typography>
                      <Typography variant="body1" className="inner-para-text">
                        Place a pre-match bet on a team to win in the &#39;1x2&#39; market.
                      </Typography>
                      <Typography variant="body1" className="inner-para-text">
                        If your selected team scores first but ends up losing the match after 90 minutes, we&#39;ll
                        refund your stake up to $100 USD!
                      </Typography>
                      <Typography variant="body1" className="inner-para-text">
                        Note: Draws do not qualify for this promotion — your team must lose the match for the refund to
                        apply.
                      </Typography>
                    </Box>

                    <Box className="inner-text-box">
                      <Typography variant="body1" className="inner-para-text">
                        Simple as that. Enjoy the Premier League action with extra protection.
                      </Typography>
                    </Box>
                  </Box>
                </Box>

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
