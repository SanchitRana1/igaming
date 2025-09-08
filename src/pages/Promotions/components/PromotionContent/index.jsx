import React, { useMemo } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import dayjs from 'dayjs';
import dayjs from 'dayjs';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import FAQSection from '../../../../components/Common_Sections/FAQSection';
// import PromotionDetailsTextContent from './constant';
import ShieldIcon from '../../../../assets/icons/Shield';
import SettingIcon from '../../../../assets/icons/Setting';
import { BackButtonWrapper } from '../../../../style';
import PromotionContentWrapper from './style';
import { parsePromotionContent, groupContentByHeadings } from '../../../../helpers/helper';

const PromotionContent = () => {
  const { contentLoading, promotionsContent, formattedDate } = usePromotionsContent();
  const navigate = useNavigate();
  const parsedContent = useMemo(() => {
    if (!promotionsContent?.content) return [];
    const contentBlocks = parsePromotionContent(promotionsContent.content);
    return groupContentByHeadings(contentBlocks);
  }, [promotionsContent?.content]);

  const terms = [
    {
      id: promotionsContent?.id,
      title: 'Terms and Conditions',
      content: promotionsContent?.termsAndConditions || '',
    },
  ];

  const getEventStatus = () => {
    const start = dayjs.utc(promotionsContent?.startDate);
    const end = dayjs.utc(promotionsContent?.endDate);
    const now = dayjs.utc();

    if (now.isBefore(start)) {
      // Event not started yet
      return `Starts on ${formattedDate(promotionsContent?.startDate)}`;
    }

    if (now.isAfter(end)) {
      // Event already ended
      return `Ended on ${formattedDate(promotionsContent?.endDate)}`;
    }

    // Event ongoing
    return `Ends ${formattedDate(promotionsContent?.endDate)}`;
  };

  const renderDynamicContent = () => {
    if (parsedContent.length === 0) return null;

    return parsedContent.map((section, index) => (
      <Box key={index} className="inner-text-box">
        <Typography variant="v6" className="inner-title-text">
          <Box className="icon-box">{index === 0 ? <ShieldIcon /> : <SettingIcon />}</Box>
          <Typography>{section.heading}</Typography>
        </Typography>
        {section.paragraphs.map((paragraph, pIndex) => (
          <Typography
            key={pIndex}
            variant="body1"
            className="inner-para-text"
            dangerouslySetInnerHTML={{
              __html: typeof paragraph === 'string' ? paragraph : paragraph.html,
            }}
          />
        ))}
      </Box>
    ));
  };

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
                  <CustomButtonIcon
                    buttonType="tertiary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/promotions');
                    }}
                  >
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
                      {promotionsContent?.isLive && (
                        <Typography component="span" className="live-label">
                          Live
                        </Typography>
                      )}
                      {getEventStatus()}
                    </Typography>

                    <Box className="inner-text-wrap">{renderDynamicContent()}</Box>
                  </Box>
                </Box>

                <FAQSection faqAccordionData={terms} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromotionContentWrapper>
  );
};

export default PromotionContent;
