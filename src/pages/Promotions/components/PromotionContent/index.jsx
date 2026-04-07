import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import dayjs from 'dayjs';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useTranslation } from 'react-i18next';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
// import FAQSection from '../../../../components/Common_Sections/FAQSection';
// import PromotionDetailsTextContent from './constant';
import ShieldIcon from '../../../../assets/icons/Shield';
import PaperPlaneIcon from '../../../../assets/icons/PaperPlaneIcon';
import { BackButtonWrapper } from '../../../../style';
import PromotionContentWrapper from './style';
import { parsePromotionContent, groupContentByHeadings } from '../../../../helpers/helper';
import SBLoader from '../../../../components/layout/Loader-logo/SBLoader';
import TermsAndConditionsSection from '../TermsAndConditionsSection';

dayjs.extend(utc);
const PromotionContent = () => {
  const { contentLoading, promotionsContent, formattedDate } = usePromotionsContent();
  const navigate = useNavigate();
  const parsedContent = useMemo(() => {
    if (!promotionsContent?.content) return [];
    const contentBlocks = parsePromotionContent(promotionsContent.content);
    return groupContentByHeadings(contentBlocks);
  }, [promotionsContent?.content]);

  const { t } = useTranslation();
  //   const formatTerms = (termsString) => {
  //   if (!termsString) return [];
  //   return termsString
  //     .split(/\r?\n/)           // split on \r\n or \n
  //     .map((line) => line.trim())
  //     .filter((line) => line.length > 0); // remove empty lines
  // };

  const terms = [
    {
      id: promotionsContent?.id,
      title: t('termsAndConditions'),
      content: promotionsContent?.termsAndConditions || t('termsAndConditions'),
    },
  ];

  const getEventStatus = () => {
    if (!promotionsContent?.startDate || !promotionsContent?.endDate) return '';
    const start = dayjs.utc(promotionsContent?.startDate);
    const end = dayjs.utc(promotionsContent?.endDate);
    const now = dayjs.utc();

    if (now.isBefore(start)) {
      // Event not started yet
      // return `Starts on ${formattedDate(promotionsContent?.startDate)}`;
      return t('startsOn', {
        date: formattedDate(promotionsContent?.startDate),
      });
    }

    if (now.isAfter(end)) {
      // Event already ended
      // return `Ended on ${formattedDate(promotionsContent?.endDate)}`;
      return t('endedOn', {
        date: formattedDate(promotionsContent?.endDate),
      });
    }

    // Event ongoing
    // return `Ends ${formattedDate(promotionsContent?.endDate)}`;
    return t('endsOn', {
      date: formattedDate(promotionsContent?.endDate),
    });
  };

  const renderDynamicContent = () => {
    if (parsedContent?.length === 0) return null;

    return parsedContent?.map((section, index) => (
      <Box key={`${section?.heading || 'section'} -${index}`} className="inner-text-box">
        <Typography variant="h6" className="inner-title-text">
          <Box className="icon-box">{index === 0 ? <ShieldIcon /> : <PaperPlaneIcon />}</Box>
          <span>{section?.heading || ''}</span>
        </Typography>
        {section?.paragraphs.map((paragraph, pIndex) => (
          <Typography
            key={pIndex}
            variant="body1"
            className="inner-para-text"
            dangerouslySetInnerHTML={{
              __html: typeof paragraph === 'string' ? paragraph : paragraph?.html || '',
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
              <Box className="game-loader">
                <SBLoader />
              </Box>
            ) : (
              <Box
                className="promotion-content-box"
                onClick={() => promotionsContent?.redirectUrl && navigate(promotionsContent?.redirectUrl)}
              >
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
                      { label: t('promotions'), href: '/promotions' },
                      { label: promotionsContent?.name, href: `/${promotionsContent?.slug}` },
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
                        <Box component="span" className="live-label">
                          Live
                        </Box>
                      )}
                      {getEventStatus()}
                    </Typography>

                    <Box className="inner-text-wrap">{renderDynamicContent()}</Box>
                  </Box>
                </Box>

                <TermsAndConditionsSection termsData={terms} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromotionContentWrapper>
  );
};

export default PromotionContent;
